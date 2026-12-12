# Graph Report - miningmaps  (2026-12-12)

## Corpus Check
- 222 files · ~10,858,908 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1343 nodes · 2419 edges · 185 communities (106 shown, 79 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d8d2f091`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- projectTypes.ts
- useUploads.ts
- dependencies
- types.ts
- devDependencies
- compilerOptions
- compilerOptions
- components.json
- env
- useI18n
- env/package.json
- scripts
- Adamson Geomatics
- Industrial Cartography / Terminal Brutalism
- playwright
- Nunavut Mining Projects
- Workflow
- Newfoundland Mining Projects
- profile/route.ts
- update_colors.cjs
- add_nwt_project.cjs
- Barrick's Fourmile project Map v2 (1)_page-0001.jpg (Barrick's Fourmile Project Map)
- Nevada Northumberland Project Area
- Northumberland Staking Report
- Ontario Mining Projects
- Adamson Geomatics: change list (2026-11-14)
- swap_phases.cjs
- update_projects.cjs
- Adamson Geomatics Main Logo
- Esri UC 2025 Plenary Certificate - Golden Triangle Geology Map
- Barkerville Claims Geologic Summary
- Little Fort Polymetallic Property
- Little Fort Polymetallic Property Report
- NWT.JPG (Northwest Territories Overview Map)
- config/package.json
- Adamson Geomatics Firm Overview
- Port Snettisham Magnetic Variation Chart
- Little Fort Polymetallic Property Map 2
- Goldin Rock Location
- Santa Fe 2 Gold Mine
- Green Mountain Gold, PGE & REE Assessment (Dec 30)
- not-found-page.tsx
- env/tsconfig.json
- tsconfig.json
- next.config.mjs
- next-sitemap.config.js
- @base-ui/react
- clsx
- 2. Field-Mapping Rules
- projects-page.tsx
- map-view.tsx
- @hookform/resolvers
- leaflet
- jose
- @miningmaps/env
- admin-page.tsx
- next
- dependencies
- radix-ui
- react-dom
- react-leaflet
- api/submissions/route.ts
- shadcn
- sonner
- provider-page.tsx
- @tailwindcss/postcss
- @tanstack/react-form
- tw-animate-css
- @types/leaflet
- services-page.tsx
- Adamson Geomatics Banner Logo Variant 1
- Adamson Geomatics Minimal Logo Variant 1
- Real Estate Institute of British Columbia Logo
- Fraser Plateau Topographic Claim Map Screenshot 141901
- root-shell.tsx
- other-projects-page.tsx
- @neondatabase/auth
- page-impl.tsx
- projectsRepo.ts
- projectCommodities.ts
- build-listing-sql.mjs
- servicesData.ts
- zod
- accomplishmentsData.ts
- @neondatabase/serverless
- react-medium-image-zoom
- @vercel/speed-insights
- vercel.json
- ProjectsPage
- project-location-map.tsx
- @fontsource/jetbrains-mono
- share-project-button.tsx
- project-view.tsx
- context.tsx
- package.json
- devDependencies
- @neon/env
- class-variance-authority
- dashboard-view.tsx
- useClientSpace.ts
- listReturn.ts
- clientSpace.ts
- project-preview-carousel-section.tsx
- sampleMapsRepo.ts
- embla-carousel-react
- postData.ts
- fonts.ts
- NWT/1.jpg
- NWT/2.jpg
- Target20230830_2.JPG (NWT Target Map)
- Ontario Mining Claims & Properties Map (5.jpg)
- Hump Zone & Roberts Lake Unstaked Areas Map (4.jpg)
- Eleonore Target Lac Ewart Granitic Pegmatite Open Map
- GESTIM Azimut Open Ground Favorable Areas Screenshot (image 2.png)
- Athabasca & Thelon Basins Regional Map (1.png)
- Quantum Utah Staking Layout Map (2025-11-17)
- ArcMap Bald Mountain Thorium Wyoming Layers Screenshot (1.png)
- Sidney Creek & Togsquanga Mineral Occurrences, Infrastructure and Geology Map
- Mt Billings Batholith Skarn Mineralization
- (en)/[[...slug]]/page.tsx
- holiday-offer-popup.tsx
- App.tsx
- modules.d.ts
- native.ts
- server.ts
- web.ts
- Athabasca Uranium Occurrences & Claims NTS74L Geological Map
- 1.png (Nevada Project Image)
- 2.jpg (Nevada Project Image)
- past-clients-preview-section.tsx
- 4.jpg (NWT Project Image)
- @aws-sdk/s3-request-presigner
- @fontsource-variable/inter
- 8.jpg (NWT Project Image)
- NT3114.JPG (NWT Project Map)
- Ontario Tungsten Open Ground Map (2026)
- Stelmine Trieste Target Project Location Map (1.jpg)
- Greenstone Target & Purple Belt Map (2.jpg)
- Bull Run Lithium Project Regional Greenstones Map (3.jpg)
- JB Lithium Target 1 Project Location Map
- Mineral Claims & Occurrences Round Top Mine Map
- BLM Mining Claim Customer Info - Halleck (BURGEX INC)
- Robots Crawler Policy
- ProjectDetailModal Component
- Cinematic Scroll Landing Page
- vercel-telemetry.tsx
- check-live.mjs
- authorize
- projectDataContext.tsx
- embla-carousel-autoplay
- es/[[...slug]]/page.tsx
- lucide-react
- motion

## God Nodes (most connected - your core abstractions)
1. `useI18n()` - 49 edges
2. `mono` - 46 edges
3. `getLocalizedPath()` - 46 edges
4. `authorize()` - 30 edges
5. `Locale` - 29 edges
6. `cn()` - 19 edges
7. `compilerOptions` - 18 edges
8. `apiFetch()` - 17 edges
9. `ProjectsPage()` - 17 edges
10. `compilerOptions` - 17 edges

## Surprising Connections (you probably didn't know these)
- `Frontend Aesthetics Guidelines` --semantically_similar_to--> `Industrial Cartography / Terminal Brutalism`  [INFERRED] [semantically similar]
  .agents/skills/frontend-design/SKILL.md → DESIGN_SYSTEM.md
- `generateStaticParams()` --indirect_call--> `err()`  [INFERRED]
  apps/web/src/app/_catchAll/page-impl.tsx → .claude/skills/add-listing/scripts/build-listing-sql.mjs
- `withRetry()` --indirect_call--> `err()`  [INFERRED]
  apps/web/src/lib/projectsRepo.ts → .claude/skills/add-listing/scripts/build-listing-sql.mjs
- `Industrial Cartography / Terminal Brutalism` --rationale_for--> `MiningMaps Project Guidelines`  [EXTRACTED]
  DESIGN_SYSTEM.md → CLAUDE.md
- `GET()` --calls--> `authorize()`  [EXTRACTED]
  apps/web/src/app/api/submissions/route.ts → apps/web/src/lib/rolesServer.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Barkerville Gold Camp Placer-Lode System** — apps_web_public_images_projects_barkerville_geologicsummaryofbarkervilleclaims_mosquito_creek_claim, apps_web_public_images_projects_barkerville_geologicsummaryofbarkervilleclaims_lowhee_cow_mountain_claim, apps_web_public_images_projects_barkerville_geologicsummaryofbarkervilleclaims_ballarat_claim [EXTRACTED 1.00]
- **Northumberland Deposit Geological and Staking Framework** — apps_web_public_images_projects_nevada_northumberland_staking_report_2_northumberland_staking_report, apps_web_public_images_projects_nevada_northumberland_staking_report_2_northumberland_staking_rationale, apps_web_public_images_projects_nevada_northumberland_geology_summaryfinal_newmont_northumberland_memo, apps_web_public_images_projects_nevada_northumberland_geology_summaryfinal_northumberland_deposits [EXTRACTED 1.00]

## Communities (185 total, 79 thin omitted)

### Community 0 - "projectTypes.ts"
Cohesion: 0.21
Nodes (12): KuulaFrame, LinkPreview, Project, projects, ProjectSection, QuickFact, TODO: Verify placeholder ID sequence against codebase, TODO: Replace with an actual property photo — reusing parent BC header image as… (+4 more)

### Community 1 - "useUploads.ts"
Cohesion: 0.13
Nodes (16): ACCEPT, FileUpload(), ItemStatus(), DOCUMENT_TYPES, FileKind, formatBytes(), MAX_DOCUMENTS, MAX_PHOTO_BYTES (+8 more)

### Community 2 - "dependencies"
Cohesion: 0.12
Nodes (17): @neon/config, dependencies, @miningmaps/env, @neon/config, @react-email/render, react-intersection-observer, react-is, resend (+9 more)

### Community 3 - "types.ts"
Cohesion: 0.09
Nodes (20): ContactForm(), DocumentRequest(), Labels, serviceAccentColors, serviceIcons, aboutTranslations, contactTranslations, servicesTranslations (+12 more)

### Community 4 - "devDependencies"
Cohesion: 0.07
Nodes (29): devDependencies, @miningmaps/config, playwright, @playwright/test, postcss, tailwindcss, @types/node, @types/react (+21 more)

### Community 5 - "compilerOptions"
Cohesion: 0.06
Nodes (31): compilerOptions, allowJs, esModuleInterop, ignoreDeprecations, incremental, isolatedModules, jsx, lib (+23 more)

### Community 6 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleResolution (+13 more)

### Community 7 - "components.json"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+12 more)

### Community 8 - "env"
Cohesion: 0.05
Nodes (36): ^build, ^check-types, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, DATABASE_URL, dist/**, .env*, ^lint (+28 more)

### Community 9 - "useI18n"
Cohesion: 0.18
Nodes (19): Footer(), AccomplishmentsSection(), icons, certifications, CertificationsSection(), CinematicHero(), DemoPreviewSection(), FieldReportsSection() (+11 more)

### Community 10 - "env/package.json"
Cohesion: 0.11
Nodes (18): dotenv, dependencies, dotenv, @t3-oss/env-core, zod, devDependencies, @miningmaps/config, typescript (+10 more)

### Community 11 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, check-types, dev, dev:native, dev:web, export:csv, export:sql (+5 more)

### Community 12 - "Adamson Geomatics"
Cohesion: 0.26
Nodes (12): Wyoming Halleck Creek Mining Claims Map (2025-09-06), Wyoming Halleck Creek Geological and Land Ownership Map (2025-09-27), Yukon Claim Map - Snowline Gold Corp. (2023-12-08), Yukon Claim and Geologic Formation Map - Snowline Gold Corp. (2023-12-08), Yukon Tungsten Open Ground Map (2026), Yukon Tungsten Open Ground Map Page 2 (2026), Yukon Tungsten Open Ground with Historical Claims Map (2026), Adamson Geomatics Open Graph Social Preview Image (+4 more)

### Community 13 - "Industrial Cartography / Terminal Brutalism"
Cohesion: 0.20
Nodes (10): Apache License 2.0, Design Thinking Framework, Frontend Aesthetics Guidelines, Frontend Design Skill, MiningMaps Project Guidelines, Next.js Vite Migration Baseline, MiningMaps Color Palette, Industrial Cartography / Terminal Brutalism (+2 more)

### Community 14 - "playwright"
Cohesion: 0.22
Nodes (8): mcp, playwright, command, enabled, type, $schema, npx, @playwright/mcp@latest

### Community 16 - "Workflow"
Cohesion: 0.07
Nodes (23): Copying images from a seller's or broker's page, Images (Cloudinary), Images the user already uploaded, Notes, Spec format for build-listing-sql.mjs, Translations (es, fr), A good order, Quick facts (+15 more)

### Community 18 - "profile/route.ts"
Cohesion: 0.13
Nodes (19): POST(), schema, POST(), schema, GET(), getAccountEmail(), getSql(), POST() (+11 more)

### Community 19 - "update_colors.cjs"
Cohesion: 0.33
Nodes (5): filesToUpdate, fs, globalsContent, globalsPath, path

### Community 20 - "add_nwt_project.cjs"
Cohesion: 0.40
Nodes (4): content, filePath, fs, path

### Community 21 - "Barrick's Fourmile project Map v2 (1)_page-0001.jpg (Barrick's Fourmile Project Map)"
Cohesion: 0.40
Nodes (5): 13N 45E Grouped Geology (1)_page-0001.jpg (Nevada 13N 45E Grouped Geology Map), Barrick's Fourmile BLM Updated_page-0001.jpg (Barrick's Fourmile BLM Claims Map), Barrick's Fourmile Claimants Add 1_page-0001.jpg (Barrick's Fourmile Claimants Map), Barrick's Fourmile project Map v2 (1)_page-0001.jpg (Barrick's Fourmile Project Map), CT_Fourmile Open Sections_20260107_page-0001.jpg (Fourmile Open Sections Map)

### Community 23 - "Northumberland Staking Report"
Cohesion: 0.40
Nodes (5): Newmont Northumberland Geological Memo, Northumberland Gold-Silver Deposits, Northumberland Staking Rationale, Northumberland Staking Report, Township 13 North Range 45 East Mining Claims Plat

### Community 25 - "Adamson Geomatics: change list (2026-11-14)"
Cohesion: 0.22
Nodes (8): 1. Sample maps open full size (urgent, quick fix): done 2026-11-16, 2. New "Sample Maps" page, 3. Services page links to the sample maps: done 2026-11-16, 4. Load the new maps from the email, 5. Clean up existing maps, Adamson Geomatics: change list (2026-11-14), Not website work, Suggested order

### Community 26 - "swap_phases.cjs"
Cohesion: 0.40
Nodes (4): content, file, fs, path

### Community 27 - "update_projects.cjs"
Cohesion: 0.40
Nodes (4): content, filePath, fs, path

### Community 28 - "Adamson Geomatics Main Logo"
Cohesion: 0.67
Nodes (3): Adamson Geomatics Full Logo, Adamson Geomatics Main Logo, Adamson Geomatics Legacy Logo

### Community 29 - "Esri UC 2025 Plenary Certificate - Golden Triangle Geology Map"
Cohesion: 0.83
Nodes (4): Chris Adamson Avatar Headshot, Esri Video Screenshot - Natural Resources Mapping, Esri UC 2025 Plenary Certificate - Golden Triangle Geology Map, Esri UC 2025 Plenary Certificate - Little Fort Polymetallic Property Map

### Community 30 - "Barkerville Claims Geologic Summary"
Cohesion: 0.50
Nodes (4): Ballarat Claim #1112033, Barkerville Claims Geologic Summary, Lowhee Cow Mountain Claim #1114560, Mosquito Creek Claim #1117244

### Community 31 - "Little Fort Polymetallic Property"
Cohesion: 0.50
Nodes (4): Little Fort Polymetallic Property Map 1, Little Fort Polymetallic Property, Trailbreaker Resources Ltd, Welcome North Capital Corp

### Community 32 - "Little Fort Polymetallic Property Report"
Cohesion: 0.50
Nodes (4): Little Fort Copper Exploration Context, Little Fort Gold & Silver Alteration Indicators, Little Fort Polymetallic Property Report, Quesnel Terrane Regional Setting

### Community 33 - "NWT.JPG (Northwest Territories Overview Map)"
Cohesion: 0.50
Nodes (4): NWT.JPG (Northwest Territories Overview Map), NWTprospectsmap.JPG (NWT Prospects Map), Pegs1.JPG (NWT Pegmatites Map), PlannedStakingArea2.JPG (NWT Planned Staking Area Map)

### Community 34 - "config/package.json"
Cohesion: 0.50
Nodes (3): name, private, version

### Community 35 - "Adamson Geomatics Firm Overview"
Cohesion: 0.50
Nodes (4): Adamson Geomatics Firm Overview, Interactive Global Map Component, Mineral Properties Marketplace, Geospatial Services Offered

### Community 36 - "Port Snettisham Magnetic Variation Chart"
Cohesion: 0.67
Nodes (3): Nikolai Project 2024 Mineral Resource Estimate Chart, Port Snettisham Magnetic Variation Chart, Port Snettisham Claim Grid Satellite Map

### Community 37 - "Little Fort Polymetallic Property Map 2"
Cohesion: 0.67
Nodes (3): Little Fort Polymetallic Property Map 2, Newmac Molybdenum Inc, Tilava Mining Corporation

### Community 38 - "Goldin Rock Location"
Cohesion: 0.67
Nodes (3): Goldin Rock Location, Goldin Rock Satellite Overview Map, Wells and Barkerville Area

### Community 39 - "Santa Fe 2 Gold Mine"
Cohesion: 0.67
Nodes (3): Santa Fe 2 Gold Mine Promotional Image, California Historic Rand Mining District, Santa Fe 2 Gold Mine

### Community 40 - "Green Mountain Gold, PGE & REE Assessment (Dec 30)"
Cohesion: 0.67
Nodes (3): Green Mountain Gold, PGE & REE Assessment (Dec 30), Green Mountain Lithologic Units (gb, GrMz, Mv), Green Mountain Gold Potential Assessment (Dec 18)

### Community 48 - "2. Field-Mapping Rules"
Cohesion: 0.08
Nodes (23): 1. Output Structure (Dashboard JSON), 2. Field-Mapping Rules, 3. Price Rules, 4. Translations (`translations.es` and `translations.fr`), 5. Response Format, 6. Reference Example (Gemstone), `author` and `contact_email` (fixed values), `date` (+15 more)

### Community 49 - "projects-page.tsx"
Cohesion: 0.12
Nodes (16): CardSubProjectList(), Sub, ExpandableSummary(), Props, PartnerNoticeRotator(), FilterDrawer(), FilterOption, FilterPanelHeader() (+8 more)

### Community 50 - "map-view.tsx"
Cohesion: 0.16
Nodes (19): createCustomIcon(), getTagColor(), MapView(), SaleFilter, CATEGORY_FILTERS, Filterable, hasOwnFilterData(), isCategoryFilter() (+11 more)

### Community 55 - "admin-page.tsx"
Cohesion: 0.14
Nodes (17): SubmissionFile, SubmissionFiles(), btnSecondary, formatDate(), commissionShare(), suggestSummary(), apiFetch(), Application (+9 more)

### Community 57 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, @aws-sdk/client-s3, next-themes, recharts, tailwind-merge, @aws-sdk/client-s3, next-themes, recharts (+1 more)

### Community 61 - "api/submissions/route.ts"
Cohesion: 0.27
Nodes (11): GET(), POST(), PROVIDERS, fileCounts(), formatCommission(), formatPrice(), SubmissionCategory, buildListing() (+3 more)

### Community 64 - "provider-page.tsx"
Cohesion: 0.10
Nodes (25): btnDanger, btnPrimary, Field(), fieldErrors(), PageShell(), Panel(), SectionTitle(), STATUS_LABEL (+17 more)

### Community 69 - "services-page.tsx"
Cohesion: 0.10
Nodes (30): pad(), pickShowcase(), SampleMapsPreviewSection(), LEGEND_FILLS, MapLegendSwatch(), SampleMapsNotice(), sampleMapsTranslations, SampleMapsTranslation (+22 more)

### Community 74 - "root-shell.tsx"
Cohesion: 0.20
Nodes (7): jsonLd, rootMetadata, RootShell(), metadata, metadata, metadata, ThemeProvider()

### Community 75 - "other-projects-page.tsx"
Cohesion: 0.30
Nodes (9): ProjectDetailModal(), ProjectDetailModalProps, commodityCategories, getCommodityCategory(), OtherProject, otherProjects, OtherProjectsPage(), priorityLevels (+1 more)

### Community 78 - "page-impl.tsx"
Cohesion: 0.19
Nodes (20): buildBreadcrumbJsonLd(), CatchAllPage(), forLocale(), generateMetadata(), generateStaticParams(), getPageData(), pageLabels, pageMeta (+12 more)

### Community 79 - "projectsRepo.ts"
Cohesion: 0.18
Nodes (15): GET(), revalidate, toProjectCategory(), getProjectSitemapEntries(), getSql(), isPlainObject(), localizeProject(), optionalList() (+7 more)

### Community 80 - "projectCommodities.ts"
Cohesion: 0.26
Nodes (9): FILTERABLE, ProjectCommodities(), COMMODITIES, COMMODITY_FILTERS, CommodityKey, isCommodityKey(), Labels, toCommodityKeys() (+1 more)

### Community 81 - "build-listing-sql.mjs"
Cohesion: 0.09
Nodes (18): blocks, CATEGORIES, checkSection(), COMMODITIES, contactBlocks, err(), errors, forbidden (+10 more)

### Community 82 - "servicesData.ts"
Cohesion: 0.33
Nodes (5): serviceDeliverables, serviceMetrics, ServiceModule, serviceModules, ServiceSampleCase

### Community 89 - "ProjectsPage"
Cohesion: 0.27
Nodes (9): buildProjectsCsv(), csvFileName(), downloadCsv(), HEADERS, ProjectCsvRow, quote(), searchableTags(), ProjectsPage() (+1 more)

### Community 92 - "share-project-button.tsx"
Cohesion: 0.40
Nodes (4): copyText(), Props, ShareLabels, ShareProjectButton()

### Community 93 - "project-view.tsx"
Cohesion: 0.06
Nodes (51): react, DATE_LOCALES, PdfPreview, ProjectLocationMap, AuthErrorBox(), AuthShell(), ButtonSpinner(), FullscreenImageViewer() (+43 more)

### Community 94 - "context.tsx"
Cohesion: 0.28
Nodes (12): Header(), LanguageSwitcher(), startGlobalProgress(), DEFAULT_LOCALE, isSupportedLocale(), LOCALE_CONFIGS, LOCALES, I18nContext (+4 more)

### Community 95 - "package.json"
Cohesion: 0.20
Nodes (9): name, overrides, next, packageManager, private, type, workspaces, apps/* (+1 more)

### Community 96 - "devDependencies"
Cohesion: 0.22
Nodes (9): next-sitemap, devDependencies, @miningmaps/config, next-sitemap, turbo, typescript, @miningmaps/config, turbo (+1 more)

### Community 99 - "dashboard-view.tsx"
Cohesion: 0.38
Nodes (5): activityData, createCustomIcon(), Dashboard(), resourceData, useProjectSummaries()

### Community 100 - "useClientSpace.ts"
Cohesion: 0.20
Nodes (18): HeaderAuthDesktop(), HeaderAuthMobile(), SIGNED_IN_ONLY, useRoleLinks(), useSignOut(), ReviewStatus, Role, AuthSession (+10 more)

### Community 101 - "listReturn.ts"
Cohesion: 0.27
Nodes (14): App(), decodeSegment(), ProjectDetails(), isListPage(), isReturningTo(), lastListUrl(), LIST_PAGES, normalize() (+6 more)

### Community 102 - "clientSpace.ts"
Cohesion: 0.11
Nodes (16): POST(), commodityKeys, FORM_COMMODITIES_FIRST, hasAtMostTwoDecimals(), LISTING_TYPES, ListingType, MAX_DOCUMENT_BYTES, optionalAmount() (+8 more)

### Community 103 - "project-preview-carousel-section.tsx"
Cohesion: 0.28
Nodes (5): pad(), ProjectFanDeck(), Props, HomeTranslation, useHomePreview()

### Community 104 - "sampleMapsRepo.ts"
Cohesion: 0.25
Nodes (13): CLOUD_NAME, CLOUDINARY_BASE, cloudinaryImage(), fileExtension(), isCloudinaryImageUrl(), isPdfUrl(), getSampleMapRows, getSampleMaps() (+5 more)

### Community 106 - "postData.ts"
Cohesion: 0.28
Nodes (4): mockPosts, Post, PostSection, PostDetailPageProps

### Community 107 - "fonts.ts"
Cohesion: 0.13
Nodes (13): telemetryNodes, planHighlightColors, planIcons, messages, NoticeMessage, PartnerProgramsModal(), PartnerProgramsModalProps, inter (+5 more)

### Community 120 - "(en)/[[...slug]]/page.tsx"
Cohesion: 0.18
Nodes (8): generateMetadata, generateStaticParams, revalidate, route, generateMetadata, generateStaticParams, revalidate, route

### Community 122 - "holiday-offer-popup.tsx"
Cohesion: 0.33
Nodes (7): HIDDEN_ON, HolidayOfferPopup(), IMAGE_SRCSET, imageUrl(), SHOW_UNTIL, promoTranslations, PromoTranslation

### Community 124 - "App.tsx"
Cohesion: 0.08
Nodes (23): AboutPage, AccountPage, AdminPage, AuthPage, CommunityPage, ContactPage, DashboardView, ForgotPasswordPage (+15 more)

### Community 136 - "past-clients-preview-section.tsx"
Cohesion: 0.40
Nodes (4): SpotlightClient, spotlightClients, PastClient, pastClients

### Community 155 - "check-live.mjs"
Cohesion: 0.50
Nodes (3): args, forbid, ids

### Community 181 - "authorize"
Cohesion: 0.06
Nodes (53): GET(), PATCH(), schema, GET(), GET(), maxDuration, PATCH(), publicField() (+45 more)

### Community 182 - "projectDataContext.tsx"
Cohesion: 0.21
Nodes (7): ClientPage(), metadata, ProjectDataContext, ProjectDataProvider(), useProjectDetail(), ProjectPageData, ProjectSummary

### Community 185 - "es/[[...slug]]/page.tsx"
Cohesion: 0.40
Nodes (4): generateMetadata, generateStaticParams, revalidate, route

## Knowledge Gaps
- **533 isolated node(s):** `[specPath, outPath]`, `spec`, `errors`, `warnings`, `COMMODITIES` (+528 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **79 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `devDependencies`, `@aws-sdk/s3-request-presigner`, `@fontsource-variable/inter`, `@base-ui/react`, `clsx`, `@hookform/resolvers`, `leaflet`, `jose`, `@miningmaps/env`, `next`, `embla-carousel-autoplay`, `radix-ui`, `motion`, `lucide-react`, `react-dom`, `react-leaflet`, `shadcn`, `sonner`, `@tailwindcss/postcss`, `@tanstack/react-form`, `tw-animate-css`, `@types/leaflet`, `@neondatabase/auth`, `zod`, `@neondatabase/serverless`, `react-medium-image-zoom`, `@vercel/speed-insights`, `@fontsource/jetbrains-mono`, `project-view.tsx`, `class-variance-authority`, `embla-carousel-react`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Why does `react` connect `project-view.tsx` to `dependencies`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Why does `Carousel()` connect `project-view.tsx` to `useI18n`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **What connects `[specPath, outPath]`, `spec`, `errors` to the rest of the system?**
  _533 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useUploads.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12857142857142856 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09359605911330049 - nodes in this community are weakly interconnected._