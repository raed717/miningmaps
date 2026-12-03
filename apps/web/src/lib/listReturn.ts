// Returning to a list (/projects, /fr/projects, /properties…) where the visitor left it.
//
// The list keeps its filters in its URL (?commodity=gold&status=for-sale&q=…, written with
// history.replaceState) and saves that URL plus its scroll position here as the visitor scrolls.
// A "return" is a browser Back/Forward (popstate) or a click on a project page's back button
// (returnToList()); App.tsx then skips its scroll-to-top and the list restores its scroll.
// Opening the list any other way (header link…) starts at the top with no filters.
// Client-only; sessionStorage keeps it per tab and across reloads.

const STORAGE_KEY = "list-return";

type SavedList = { path: string; url: string; scrollY: number };

const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

/** Path a pending return is headed to, until that page has restored its scroll. */
let returningTo: string | null = null;

if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    returningTo = normalize(window.location.pathname);
  });
}

/** Pages that save and restore their position (each locale's projects lists). */
const LIST_PAGES = ["/projects", "/properties"];

function isListPage(path: string): boolean {
  const clean = normalize(path).replace(/^\/(es|fr)(?=\/|$)/, "") || "/";
  return LIST_PAGES.includes(clean);
}

/**
 * True while a return to the list at `path` is in progress (App.tsx then leaves the scroll alone).
 * Back/Forward to any other page behaves as before (App.tsx scrolls up, then the browser's own
 * scroll restoration may put it back where it was).
 */
export function isReturningTo(path: string): boolean {
  return returningTo === normalize(path) && isListPage(path);
}

/** Called by App.tsx on a route change that is not a return to `path`: drop any stale return. */
export function settleReturn(path: string): void {
  if (!isReturningTo(path)) returningTo = null;
}

export function saveList(scrollY: number): void {
  try {
    const path = normalize(window.location.pathname);
    // While a return to this list is still restoring, keep the position being restored (the page
    // is at the top until then; React's dev double-run of effects would otherwise save 0).
    const keep = returningTo === path ? readSaved() : null;
    const saved: SavedList = {
      path,
      url: path + window.location.search,
      scrollY: keep?.path === path ? keep.scrollY : scrollY,
    };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {}
}

function readSaved(): SavedList | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedList) : null;
  } catch {
    return null;
  }
}

/** Last list visited in this tab, if it is one of `paths` (e.g. this locale's lists). */
export function lastListUrl(paths: string[]): string | null {
  const saved = typeof window === "undefined" ? null : readSaved();
  return saved && paths.map(normalize).includes(saved.path) ? saved.url : null;
}

/** Mark the coming navigation to `url` as a return (used by "Back to projects" buttons). */
export function returnToList(url: string): void {
  returningTo = normalize(url.split(/[?#]/)[0]);
}

/**
 * On a list page: if this mount is a return, scroll back to the saved position once the page is
 * tall enough (cards may still be rendering), then end the return. Returns a cancel function.
 */
export function restoreListScroll(): () => void {
  const path = normalize(window.location.pathname);
  if (returningTo !== path) return () => {};
  const saved = readSaved();
  if (!saved || saved.path !== path || saved.scrollY <= 0) {
    returningTo = null;
    return () => {};
  }

  // The flag stays set until the scroll is done: App.tsx's effect runs after this page's (parent
  // effects run after children's) and must still see the return, or it scrolls to the top.
  let frame = 0;
  let tries = 0;
  const attempt = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max >= saved.scrollY || tries++ > 90) {
      window.scrollTo({ top: Math.min(saved.scrollY, Math.max(max, 0)), left: 0 });
      returningTo = null;
      return;
    }
    frame = window.requestAnimationFrame(attempt);
  };
  frame = window.requestAnimationFrame(attempt);
  return () => window.cancelAnimationFrame(frame);
}
