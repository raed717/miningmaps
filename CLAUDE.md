# miningmaps

This file provides context about the project for AI assistants.

## Project Overview

- **Ecosystem**: Typescript

## Tech Stack

- **Runtime**: none
- **Package Manager**: npm

### Frontend

- Framework: Next.js (App Router)
- CSS: tailwind
- UI Library: shadcn-ui

### Additional Features

- Testing: playwright

## Project Structure

```
miningmaps/
├── apps/
│   ├── web/         # Frontend application
│   │   ├── src/App.tsx   # Client SPA shell used during the Vite -> Next App Router migration baseline
│   │   ├── src/app/_catchAll/page-impl.tsx   # Shared catch-all page (routing, data, metadata, static params)
│   │   ├── src/app/(en)|es|fr/   # One root layout + [[...slug]]/page.tsx + not-found.tsx per locale (for <html lang>)
│   │   ├── src/views/   # Route views rendered by the client app shell
│   │   ├── src/lib/servicesData.ts   # Shared service catalog for homepage and services route
├── packages/
```

## Common Commands

- `npm install` - Install dependencies
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run tests

The web app currently follows the official Next.js Vite migration baseline: a catch-all App Router entry renders a client-only app shell, and `generateStaticParams()` must be updated whenever a new client route is added.

There is no `src/app/layout.tsx`: each locale has its own root layout so the server HTML has the right `<html lang>` (a single root layout can't see a prerendered page's URL). `(en)/[[...slug]]` serves `/…`, `es/[[...slug]]` and `fr/[[...slug]]` serve `/es/…` and `/fr/…`; their `page.tsx` files are thin wrappers around `forLocale()` in `src/app/_catchAll/page-impl.tsx`, which works on the full path (`["es", "projects", id]`). The layouts share `_catchAll/root-shell.tsx` (global CSS, metadata, JSON-LD); the not-found files share `_catchAll/not-found-impl.tsx`. `revalidate` must stay a literal in each route file. Switching language crosses root layouts, so Next does a full page load.

The production build no longer uses `output: "export"` so that API routes (`/api/contact`, `/api/newsletter`) run as serverless functions on Vercel; pages are still prerendered.

## Database

- Neon Postgres via `@neondatabase/serverless` (HTTP driver), configured with `DATABASE_URL` (pooled connection string).
- SQL migrations live in `migrations/` (run with the direct, non `-pooler` connection string).
- `newsletter_subscribers` table (`migrations/002_newsletter_subscribers.sql`) is written by `apps/web/src/app/api/newsletter/route.ts`; the signup UI is `apps/web/src/components/NewsletterForm.tsx`, rendered in the footer.

## Projects data (Neon)

- Projects are read from the Neon `projects` table on the server (`src/lib/projectsRepo.ts`), ordered by `sort_order` (`migrations/004_projects_sort_order.sql`; new rows without one are listed last). The catch-all pages use ISR (`revalidate = 300`), but a page only rebuilds when someone visits it after that window, so a page nobody visits keeps showing old data for days (Nov 2026: an outside checker still saw Little Fort's old expiry date a day after the DB fix). A 404 for a project URL visited before its row exists is cached by Vercel and is NOT refreshed by `revalidate` (Next 15.0). **After every SQL change to `projects` in Neon, run `npm run revalidate -- <ids>`** (`toolbox/revalidate.mjs`; also takes a migration `.sql` path to read its ids, or `all`; in PowerShell call `node --env-file-if-exists=apps/web/.env.local toolbox/revalidate.mjs ...` directly). It calls `POST /api/revalidate` (`src/app/api/revalidate/route.ts`, `Authorization: Bearer $REVALIDATE_SECRET`, body `{"ids":["on-001"]}`; also refreshes home, lists, map and the project sitemap) and then loads each en/es/fr project page once so the fresh copy is built. The admin dashboard (`../dashboard_website`, `src/lib/liveSite.ts`) calls the endpoint itself after every create/update/delete/reorder, so this manual step is only for SQL run outside it; it needs the same `REVALIDATE_SECRET` in its `.env.local`.
- To add projects: declare them in `toolbox/NewProjects.ts` (typed `Project[]`) and run `npm run export:sql:new`. It errors if an id exists (projectData.ts or DB), appends the source to `projectData.ts` (via the TypeScript AST), writes `migrations/NNN_add_<id>_<title>.sql` (new ids get the last `sort_order`), and regenerates `migrations/001_projects_seed.sql` + the CSVs. Then run the new file in the Neon SQL Editor. All migrations live in the root `migrations/` folder. See `toolbox/README.md`.
- Project translations live in `projects.translations` (jsonb, `migrations/016_projects_translations.sql`): `{ "fr": {...}, "es": {...} }` with `title`, `summary`, `region`, `date`, `tags` (replaces the list), `quick_facts` and `sections` (merged by index; `null`/missing/empty keeps English). `localizeProject()` in `projectsRepo.ts` applies them on the server (translated `tags` keep the English ones in `tagKeys`; filters must use `filterTags()` from `src/lib/projectTags.ts`, search uses `searchableTags()`, chips and keywords use `displayTags()`); `getProjects/getProject/getProjectSummaries(locale)` return one language and never ship the translations blob. `getPageData` and `generateMetadata` pass the locale from the URL (`/es`, `/fr`). Fixed labels on the detail page come from `projectsTranslations[locale].detail`. Untranslated projects are being translated in batches: write `toolbox/translations/<id>.json` (`{ es, fr }`), run `npm run export:sql:translations -- --name batch_NN <ids>` (checks the files against the English rows in Neon, writes `migrations/NNN_translations_batch_NN.sql`), and track progress in `toolbox/TRANSLATIONS.md`.
- `/sample-maps` (`src/views/sample-maps-page.tsx`) lists rows of the Neon `sample_maps` table (`migrations/017_sample_maps.sql`): published rows only, ordered by `sort_order`, filtered client-side by `map_type` (`?type=claim-tenure`; allowed values in `src/lib/sampleMapTypes.ts`, kept in sync with the table's CHECK constraint). `src/lib/sampleMapsRepo.ts` loads them per locale (`translations` jsonb: `title`, `description`, `region`, `link_label`) and returns `[]` if the table doesn't exist. `image_url` is a Cloudinary image or PDF; `src/lib/cloudinary.ts` builds the thumbnail (900px) and full-size (3000px) URLs, rendering a PDF page as JPG (`pdf_page`, default 1, `migrations/023_sample_maps_pdf_page.sql`; read via `to_jsonb` so the query works before 023 runs). Sent to the client as `ProjectPageData.sampleMaps` / `useSampleMaps()` (on `/sample-maps`, `/services`, and the home page without descriptions, where `src/components/home/sample-maps-preview-section.tsx` shows 3 maps from different projects (one large, two small) from `md` up, and on phones every map in a continuously scrolling strip (CSS `ticker-scroll` on two copies of the list; pauses on hover/focus, while the viewer is open, or via its pause button; static and scrollable under reduced motion) plus per-type links; it hides itself when there are no maps). Labels in `src/lib/i18n/translations/sampleMaps.ts`.
- `/services` links service lines and outputs to `/sample-maps?type=…` via `src/lib/serviceMapLinks.ts` (`SERVICE_MAP_LINKS`, keyed by module id + item index, so the services lists must stay index-aligned across en/es/fr). A link only renders when that category has published maps; each module without hand-picked `sampleCases` also shows up to 3 matching thumbnails (`pickModuleMaps`: unused, featured, varied regions first).
- `/services` tabs: services, past clients (`?tab=clients`, `src/lib/pastClientsData.ts`) and partners (`?tab=partners`, `src/lib/partnersData.ts`; `kind` business / group / institution / gemSeller / lawFirm (Scale icon; Dentons, Bennett Jones, McCarthy Tétrault from Chris, no logos yet) sets the label and fallback icon (`partnerKindIcons` in `services-page.tsx`); facebook.com links get "Visit on Facebook", others "Visit website"; optional per-partner `logo` and `discount` (dollars off, or `unit: "percent"` for % off purchases), translated descriptions keyed by partner id in `partnersSection.descriptions`). Not the same as the `/partners` referral-program page.
- `/map` (`src/app/map/map-view.tsx`) filters parents and sub-projects separately: each is matched on its own category/commodities/tags via `matchesListingFilter()` (a sub-project with no commodities, or no tags for a tag filter, uses its parent's: `hasOwnFilterData()`) and its own `isForSale` (status: all / for sale / sold). A parent stays listed, dimmed and without a marker, when only its sub-projects match. Counts are map targets (parents + sub-projects). An id listed in a parent's `subProjectIds` only shows under that parent, even if its row isn't typed `subproject`. Tag bar: metals plus the fossils/agates/gemstones group, as on `/projects`.
- `/map` on phones (below `md`) the sidebar is an off-canvas drawer, so the top-left row shows what it would: the "Projects" button carries the visible count and a chip shows the active filter + sale status with one clear button. The tag bar is a single sideways-scrolling row below `lg` (edge fades with chevrons while there is more to scroll, the active button is scrolled into view; buttons use `aria-pressed`), and Leaflet's bottom controls are lifted 4.25rem so the coordinates disclaimer stays above the bar. Specimen button labels come from `mapOverlay.specimenLabels`. The map is `100svh - 4rem - 1px` tall (header = 4rem + 1px border); below 360px the header hides its wordmark so pages don't overflow sideways. Headless Chromium renders /map at ~1 FPS (no GPU), so animations look broken there; real Chrome runs ~100 FPS.
- Seasonal offer popup: `src/components/holiday-offer-popup.tsx`, mounted in `App.tsx`, texts in `lib/i18n/translations/promo.ts`. Shows once per visitor (localStorage `STORAGE_KEY`) ~1.5s after the first page loads, only once its Cloudinary image (`f_auto,q_auto,w_…` srcset) has loaded, never on sign-in/sign-up/account/dashboard/community, and not after `SHOW_UNTIL`. New campaign = new image, texts, `SHOW_UNTIL` and `STORAGE_KEY`. `?offer` on any URL previews it.
- `projects.category` (`migrations/037_projects_category.sql`, `038_…`) says what a listing is: `mineral_property` | `gemstone` | `mineral_specimen` | `fossil` | `real_estate` | `map_portfolio` (CHECK constraint; default `mineral_property`). It is independent of `type`, which only says project vs sub-project. Rule used to classify: whole crystals = `mineral_specimen`, cut/cabochon/rough-for-cutting and agate/jasper/lapis/nephrite lots = `gemstone`, pages showing mapping work done for clients = `map_portfolio`. `src/lib/projectCategories.ts` holds the list and `matchesListingFilter()`: on `/projects` and `/map` the "Fossils, Agates & Gemstones" group and its Fossils / Gemstones buttons match on category ("Agates" and the metal filters still match tags). Keep the list in sync with the CHECK constraint and the dashboard's `CATEGORIES` (`../dashboard_website/src/lib/types.ts`). `toolbox/NewProjects.ts` entries take an optional `category`.
- `projects.commodities` (`migrations/039_projects_commodities.sql`) is a `text[]` of fixed keys, **primary first** (`gold`, `silver`, `copper`, `zinc`, `lead`, `nickel`, `cobalt`, `platinum`, `palladium`, `molybdenum`, `uranium`, `lithium`, `bismuth`, `cadmium`, `tungsten`, `antimony`, `gallium`, `tin`, `iron`, `thorium`, `rare_earths`, `aggregate`; CHECK `commodities <@ ARRAY[...]`, GIN index, default `'{}'`). Empty for gemstones, specimens, fossils, real estate and listings whose metal isn't stated. Labels (en/fr/es) and symbols live in code, not the DB: `src/lib/projectCommodities.ts` (`COMMODITIES`, `commodityLabel()`, `COMMODITY_FILTERS`). The metal buttons on `/projects` and `/map` (Gold, Silver, Copper, Platinum, Cobalt, Nickel, Uranium, Lithium, Tungsten) match this column, not tags (Chris's wording is "Tungsten", never "Wolfram"; a new button also needs a colour in `getTagColor()` in `map-view.tsx`); "Platinum" matches platinum OR palladium. Commodity tags ("Gold", "Au", "PGE"…) were removed from `tags` (and the index-aligned es/fr tags) by `migrations/040_remove_commodity_tags.sql` (its backup table `projects_tags_backup_040` was dropped on 2026-12-03 once the result was checked); don't add them back: the project detail page shows them as periodic-table tiles in the meta card (`src/components/project-commodities.tsx`: primary first, spanning two columns with a "Main" badge; metals with a /projects button link to `/projects?commodity=<key>`, which preselects that filter) and its Tags list shows only `tags`; cards, the home carousel and SEO keywords use `displayTags()` and search uses `searchableTags()` from `src/lib/projectTags.ts` (commodities first, in the page's language, then tags); the dashboard's search matches the column too. The CSV "commodities" column and the detail page's meta-description fallback also read it. `projectsRepo.ts` reads it via `to_jsonb(p) -> 'commodities'` so the query doesn't fail before 039 runs, but until then every row has no commodities and the metal filters show nothing: run 039 before deploying. Keep the key list in sync with the CHECK constraint and the dashboard's `COMMODITIES` (`../dashboard_website/src/lib/types.ts`). `toolbox/NewProjects.ts` entries take an optional `commodities`.
- `/projects` filters (`src/views/projects-page.tsx` + `src/components/projects-filter-panel.tsx`): from `lg` up a sticky left sidebar (search, status, commodity tiles in a 2-column "periodic table", fossils/agates/gemstones), compact cards beside it in an auto-fill grid (`minmax(17.5rem,1fr)`: 3 columns on wide screens, 2 on laptops/tablets; 16:9 image, 3-line summary, sub-project lists collapsed to 3 via `src/components/card-sub-project-list.tsx`). Below `sm` the same card renders as a ~114px row (thumbnail left; status, region, title, id and sub-project count right; summary/tags/share hidden; sub-projects listed only while searching). The card body has no z-index so the card-wide link covers the text; buttons inside sit at z-20; below `lg` a sticky toolbar (search + Filters button with active-count badge) opens the same panel in a left drawer, portalled to `<body>` because `<main>` (z-10) sits under the sticky header (z-50). Counts next to each option are faceted: what that option would show with the current search and the other filter. Labels in `projectsTranslations[locale].filters`. Filters live in the URL (`?q=`, `?status=for-sale|sold`, `?commodity=<key>`, `?type=specimens|fossils|agates|gemstones`; written with `history.replaceState`; older `?forSale=true` / `?sold=true` / `?filter=` links still read), so a reload or shared link shows the same list. Returning to a list keeps its filters and scroll: `src/lib/listReturn.ts` saves the list URL + scroll in sessionStorage, browser Back/Forward (popstate) or the project page's "Back to projects" / floating "Back" buttons (`returnToList()`) mark a return, `App.tsx` then skips its scroll-to-top, and the list calls `restoreListScroll()` once its URL filters are applied. The header's Projects link opens a fresh list.
- `src/lib/projectData.ts` is kept as a backup/draft only. Never import its data at runtime; import types via `src/lib/projectTypes.ts` (type-only re-exports).
- If Neon is down, `projectsRepo.ts` retries, then **throws**; don't add a fallback list. Throwing makes ISR keep the last good page, while a fallback that lacks a project turns its page into a cached 404 (Nov 17–25, 2026: Neon stopped, and 17 projects missing from `projectData.ts` became 404s in all 3 languages). A build also fails while Neon is down, which leaves the previous deployment live.
- `_catchAll/page-impl.tsx` sends each route only what it needs (`getPageData`): full project + related summaries on `/projects/[id]`, summaries (no `sections`) on list/map/dashboard, 6 previews on home. Client components read it via hooks in `src/lib/projectDataContext.tsx`.
- Project detail pages are server-rendered for SEO; only the Leaflet map (`src/components/project-location-map.tsx`) is browser-only.
- `projects.updated_at` is maintained by the `projects_set_updated_at` trigger (`migrations/005_projects_updated_at_trigger.sql`); it feeds sitemap `<lastmod>`.
- Unknown paths return a real 404: `routeExists()` in `_catchAll/page-impl.tsx` checks `STATIC_PAGES`, the DB (projects) and `mockPosts`, then calls `notFound()`; each locale's `not-found.tsx` (re-exporting `_catchAll/not-found-impl.tsx`) renders the app shell's not-found view. Add new single-segment routes to `STATIC_PAGES` (it also drives `generateStaticParams()`) as well as `App.tsx`. Global CSS is imported in `src/app/_catchAll/root-shell.tsx`.
- Project URLs are in `/sitemap-projects.xml` (`src/app/sitemap-projects.xml/route.ts`, from the DB, every 5 minutes); next-sitemap excludes `/projects/*` and lists that sitemap in the `/sitemap.xml` index.
- The header loads the auth SDK lazily (`loadAuthClient()` in `src/lib/useAuthSession.ts`) to keep it out of every page's initial JS.
- `NEXT_DIST_DIR=dist/check-build npx next build` builds into a separate folder so it doesn't clash with a running `next dev` (both otherwise use `.next`).

## Auth (Neon Managed Better Auth)

- Neon CLI is linked via `.neon` (project `AdamsonGeomatics`, branch `production`); `neon.ts` declares `auth: true`. `neon env pull` writes to the root `.env.local`; the Next app reads its own `apps/web/.env*`.

- Identity lives in the `neon_auth` schema (managed by Neon). Extra sign-up fields (first/last name, region, referral source) live in `user_profiles` (`migrations/003_user_profiles.sql`), keyed by `neon_auth."user".id`.
- `@neondatabase/auth` browser client in `apps/web/src/lib/authClient.ts`, configured with `NEXT_PUBLIC_NEON_AUTH_URL` (inlined at build time; listed in `turbo.json` env).
- The SDK's Next.js server helpers (`/next`, `/next/server`) require Next 16; this app is on Next 15, so it uses the plain browser client. Root `package.json` `overrides` pins `next` to 15.0.8 because the SDK's optional Next 16 peer otherwise gets hoisted. Remove the override when upgrading to Next 16.
- API routes authenticate with `Authorization: Bearer <jwt>` verified against the Auth URL's JWKS (`apps/web/src/lib/authServer.ts`). Get the JWT client-side with `getAuthToken()` (reads `session.token`; `authClient.token()` is unreliable because the SDK dedupes it with cached `getSession`).
- Routes: `/sign-up`, `/sign-in`, `/account` (`src/views/auth-page.tsx`, `src/views/account-page.tsx`), profile API at `/api/profile`.
- Confidential documents: a project section `{type: "DocumentRequest", heading, title, content}` (`title` = the document's name) renders `src/components/document-request.tsx`: an "On request" card with a "Request by email" button (mailto the project's `contactEmail`, fallback chris@miningpropertymaps.com, subject and body pre-filled with the document name and project URL in the page's language). The document is never on the site; no sign-in is needed (the user asked for email instead of sign-in, 2026-12-07). Editable in the dashboard ("Confidential document request"). First used on sk-004 (`migrations/042_sk004_mt_wells_package.sql`, text changed to on-request by `043_sk004_update_on_request.sql`).
- `/community` (`src/views/community-page.tsx`) is the members-only "coming soon" landing page shown after sign-in and sign-up (and when a signed-in user opens `/sign-in`); signed-out visitors are redirected to `/sign-in`. It's `noindex` and excluded from the sitemap. Linked from the header account menu with a "Soon" badge.

## Maintenance

Keep CLAUDE.md updated when:

- Adding/removing dependencies
- Changing project structure
- Adding new features or services
- Modifying build/dev workflows

## Design System

See `DESIGN_SYSTEM.md` in the root directory for the application's aesthetic guidelines (Industrial Cartography / Terminal Brutalism), color variables, and styling instructions for new pages.

AI assistants should suggest updates to this file when they notice relevant changes.

## Accomplished

- **Project detail modal**: Created `ProjectDetailModal.tsx` to replace the inline DOM toggle on the Other Projects page. The modal features a full-screen backdrop overlay, Escape key/click-outside/close button dismissal, AnimatePresence enter/exit animations, and displays all fields (Titles, Owners, Subtypes, Good To, MINFILE Association, Summary) with icon-labeled sections.
