"use client";

import { useCallback, type ComponentType, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { inter, mono } from "@/lib/fonts";
import { useAuthSession } from "@/lib/useAuthSession";

export type NavItem<V extends string = string> = {
  view: V;
  label: string;
  Icon: ComponentType<{ className?: string }>;
  /** Items waiting for action: shown next to the label, with a live pip when above zero. */
  count?: number;
};

export type ShellLink = { href: string; label: string; Icon: ComponentType<{ className?: string }> };

/**
 * URL state for a dashboard: `?view=` picks the section, other keys (id, status, …) are section state.
 * Changing view or selection pushes a history entry so Back works; filters replace it.
 */
export function useDashboardParams<V extends string>(views: readonly V[], fallback: V) {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const params = useSearchParams();
  const raw = params?.get("view") ?? "";
  const view = (views as readonly string[]).includes(raw) ? (raw as V) : fallback;

  const set = useCallback(
    (updates: Record<string, string | null>, mode: "push" | "replace" = "push") => {
      const next = new URLSearchParams(params?.toString() ?? "");
      for (const [k, v] of Object.entries(updates)) {
        if (v === null || v === "") next.delete(k);
        else next.set(k, v);
      }
      const qs = next.toString();
      const url = qs ? `${pathname}?${qs}` : pathname;
      if (mode === "push") router.push(url, { scroll: false });
      else router.replace(url, { scroll: false });
    },
    [params, pathname, router]
  );

  const href = useCallback(
    (v: V, extra: Record<string, string> = {}) => {
      const next = new URLSearchParams({ view: v, ...extra });
      return `${pathname}?${next.toString()}`;
    },
    [pathname]
  );

  return { view, get: (k: string) => params?.get(k) ?? null, set, href };
}

/** Sidebar dashboard used by /admin and /provider. Sits under the site header (4rem + 1px border). */
export function DashboardShell<V extends string>({
  space,
  roleLabel,
  nav,
  active,
  hrefFor,
  links,
  children,
}: {
  space: string;
  roleLabel: string;
  nav: NavItem<V>[];
  active: V;
  hrefFor: (v: V) => string;
  links: ShellLink[];
  children: ReactNode;
}) {
  const session = useAuthSession();
  const user = session.status === "signed-in" ? session.user : null;

  return (
    <div className={`relative flex w-full flex-1 flex-col bg-background text-foreground lg:flex-row ${inter.className}`}>
      {/* Desktop sidebar */}
      <aside className="sticky top-[calc(4rem+1px)] hidden h-[calc(100svh-4rem-1px)] w-64 shrink-0 flex-col border-r border-border bg-card/60 lg:flex">
        <div className="border-b border-border px-5 py-5">
          <div className={`text-[10px] font-bold uppercase tracking-[0.24em] text-primary ${mono.className}`}>{space}</div>
          {user && (
            <div className="mt-3 min-w-0">
              <div className="truncate text-sm font-bold text-white">{user.name}</div>
              <div className="truncate text-[11px] text-muted-foreground">{user.email}</div>
            </div>
          )}
          <span
            className={`mt-3 inline-flex border border-border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}
          >
            {roleLabel}
          </span>
        </div>

        <nav aria-label={space} className="flex-1 overflow-y-auto py-3">
          {nav.map((item) => (
            <SideLink key={item.view} item={item} href={hrefFor(item.view)} active={item.view === active} />
          ))}
        </nav>

        <div className="border-t border-border py-3">
          {links.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-5 py-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none ${mono.className}`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="flex-1">{label}</span>
              <ArrowUpRight className="h-3 w-3 opacity-50" />
            </Link>
          ))}
        </div>
      </aside>

      {/* Phone / tablet: sideways-scrolling section bar */}
      <div className="sticky top-[calc(4rem+1px)] z-30 border-b border-border bg-background/95 backdrop-blur-md lg:hidden">
        <div className={`flex items-center gap-3 px-4 pt-3 text-[10px] font-bold uppercase tracking-[0.24em] text-primary ${mono.className}`}>
          {space}
          <span className="text-muted-foreground">· {roleLabel}</span>
        </div>
        <nav aria-label={space} className="flex w-0 min-w-full gap-1 overflow-x-auto px-2 pb-2 pt-2 [scrollbar-width:none]">
          {nav.map((item) => {
            const on = item.view === active;
            return (
              <Link
                key={item.view}
                href={hrefFor(item.view)}
                scroll={false}
                aria-current={on ? "page" : undefined}
                className={`flex shrink-0 items-center gap-2 border px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${mono.className} ${
                  on ? "border-primary bg-primary/10 text-white" : "border-transparent text-muted-foreground hover:text-white"
                }`}
              >
                <item.Icon className="h-3.5 w-3.5" />
                {item.label}
                {!!item.count && <CountTag n={item.count} />}
              </Link>
            );
          })}
          {links.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center gap-2 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-white ${mono.className}`}
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </Link>
          ))}
        </nav>
      </div>

      <main className="relative min-w-0 flex-1">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-size-[4rem_4rem]" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-8 md:px-8 md:py-10">{children}</div>
      </main>
    </div>
  );
}

function SideLink({ item, href, active }: { item: NavItem; href: string; active: boolean }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "page" : undefined}
      className={`group relative flex items-center gap-3 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:bg-white/5 focus-visible:outline-none ${mono.className} ${
        active ? "bg-primary/10 text-white" : "text-muted-foreground hover:bg-white/[0.03] hover:text-white"
      }`}
    >
      {/* Survey line: the active section is marked like a staked line on a claim map. */}
      <span
        aria-hidden
        className={`absolute inset-y-0 left-0 w-[3px] transition-colors ${
          active ? "bg-primary shadow-[0_0_12px_color-mix(in_oklab,var(--primary)_70%,transparent)]" : "bg-transparent group-hover:bg-border"
        }`}
      />
      <item.Icon className={`h-4 w-4 shrink-0 ${active ? "text-primary" : ""}`} />
      <span className="flex-1 truncate">{item.label}</span>
      {!!item.count && <CountTag n={item.count} />}
    </Link>
  );
}

/** Waiting-items readout: zero-padded count with a live pip. */
export function CountTag({ n }: { n: number }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-primary/50 bg-primary/10 px-1.5 py-px text-[10px] font-bold tabular-nums text-primary ${mono.className}`}
      aria-label={`${n} waiting`}
    >
      <span aria-hidden className="h-1.5 w-1.5 bg-primary motion-safe:animate-pulse" />
      {String(n).padStart(2, "0")}
    </span>
  );
}

/** Title row of a dashboard section. */
export function ViewHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
      <div className="min-w-0">
        <div className={`mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-primary ${mono.className}`}>{eyebrow}</div>
        <h1 className="text-3xl font-black uppercase leading-none tracking-tighter text-white md:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </header>
  );
}

/** Segmented status filter with counts. */
export function FilterTabs<K extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { key: K; label: string; count?: number }[];
  value: K;
  onChange: (k: K) => void;
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="mb-5 flex flex-wrap gap-px border border-border bg-border">
      {options.map((o) => {
        const on = o.key === value;
        return (
          <button
            key={o.key}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(o.key)}
            className={`flex flex-1 items-center justify-center gap-2 px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-primary ${mono.className} ${
              on ? "bg-primary text-black" : "bg-background text-muted-foreground hover:text-white"
            }`}
          >
            {o.label}
            {o.count !== undefined && <span className={`tabular-nums ${on ? "text-black/70" : "text-white/40"}`}>{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
