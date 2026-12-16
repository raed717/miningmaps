"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Database,
  MapPin,
  Target,
  FolderKanban,
  Download,
  LockKeyhole,
  SlidersHorizontal,
} from "lucide-react";
import { inter, mono } from "@/lib/fonts";
import { useProjectSummaries } from "@/lib/projectDataContext";
import { otherProjects } from "@/lib/otherProjectsData";
import { PartnerNoticeRotator } from "@/components/partner-notice-rotator";
import { ShareProjectButton } from "@/components/share-project-button";
import { ExpandableSummary } from "@/components/expandable-summary";
import { CardSubProjectList } from "@/components/card-sub-project-list";
import { displayTags, searchableTags } from "@/lib/projectTags";
import { SPECIMEN_FILTERS, SPECIMENS_FILTER, matchesListingFilter } from "@/lib/projectCategories";
import {
  COMMODITIES,
  COMMODITY_FILTERS,
  commodityFilterKeys,
  commodityFilterLabel,
  commodityLabel,
} from "@/lib/projectCommodities";
import { restoreListScroll, saveList } from "@/lib/listReturn";
import {
  FilterDrawer,
  FilterPanelHeader,
  ProjectsFilterPanel,
  SearchBox,
  type FilterOption,
  type SaleFilter,
} from "@/components/projects-filter-panel";
import { buildProjectsCsv, csvFileName, downloadCsv } from "@/lib/projectsCsv";
import { useI18n } from "@/lib/i18n/context";
import { projectsTranslations } from "@/lib/i18n/translations/projects";
import { getLocalizedPath } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/types";

type ProjectsPageProps = {
  showOnlyForSale?: boolean;
  locale?: Locale;
};

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightMatch(text: string, query: string) {
  if (!query.trim()) return text;

  const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, "gi"));
  if (parts.length === 1) return text;

  return parts.map((part, index) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={index} className="bg-primary/30 text-inherit">
        {part}
      </mark>
    ) : (
      <span key={index}>{part}</span>
    )
  );
}

// Commodity filters: same list as /map, matched on projects.commodities (see projectCommodities.ts).
// The specimens group and its Fossils / Gemstones buttons match on projects.category; see projectCategories.ts.
const SPECIMEN_TAGS: readonly string[] = SPECIMEN_FILTERS;
const FOSSILS_GEMSTONES_TYPE = SPECIMENS_FILTER;

export default function ProjectsPage({ showOnlyForSale = false, locale: propLocale }: ProjectsPageProps) {
  const { locale: ctxLocale } = useI18n();
  const locale = propLocale || ctxLocale;
  const t = projectsTranslations[locale] || projectsTranslations.en;

  const projects = useProjectSummaries();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [saleFilter, setSaleFilter] = useState<SaleFilter>("all");
  // Filter drawer on screens below lg (the sidebar takes its place from lg up).
  const [filtersOpen, setFiltersOpen] = useState(false);
  const closeFilters = useCallback(() => setFiltersOpen(false), []);

  // Filters live in the URL (?q=…&status=for-sale&commodity=gold or &type=fossils), so Back from a
  // project page, a reload or a shared link shows the same list. Read once on mount; written back
  // below with history.replaceState. Older links' ?forSale=true / ?sold=true / ?filter= still work.
  const [urlRead, setUrlRead] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const status = params.get("status");
      if (status === "for-sale" || params.get("forSale") === "true" || params.get("filter") === "for-sale") {
        setSaleFilter("for-sale");
      } else if (status === "sold" || params.get("sold") === "true" || params.get("filter") === "sold") {
        setSaleFilter("sold");
      }
      const q = params.get("q");
      if (q) setSearchQuery(q);
      // ?commodity=gold (links from the project page's commodity tiles) -> that metal's button.
      const commodityParam = params.get("commodity")?.toLowerCase();
      const commodityFilter = COMMODITY_FILTERS.find((f) =>
        (f.keys as readonly string[]).includes(commodityParam ?? ""),
      );
      if (commodityFilter) setActiveFilter(commodityFilter.filter);
      const typeParam = params.get("type")?.toLowerCase();
      if (
        typeParam === "fossils-agates-gemstones" ||
        typeParam === "specimens" ||
        typeParam === "fossils" ||
        typeParam === "agates" ||
        typeParam === "gemstones"
      ) {
        if (typeParam === "fossils-agates-gemstones" || typeParam === "specimens") {
          setActiveFilter(FOSSILS_GEMSTONES_TYPE);
        } else {
          const matchedTag = SPECIMEN_TAGS.find((t) => t.toLowerCase() === typeParam);
          if (matchedTag) setActiveFilter(matchedTag);
        }
      }
    }
    setUrlRead(true);
  }, []);

  // Coming back (browser Back, or a project page's back button): scroll to where the visitor was,
  // once the URL's filters are applied. Must run before the URL-sync effect below saves again.
  useEffect(() => {
    if (!urlRead) return;
    return restoreListScroll();
  }, [urlRead]);

  // Keep the URL in step with the filters (replaceState: no new history entries) and remember
  // this list's URL and scroll position for the return.
  useEffect(() => {
    if (!urlRead) return;
    const params = new URLSearchParams(window.location.search);
    for (const key of ["q", "status", "commodity", "type", "forSale", "sold", "filter"]) params.delete(key);
    if (searchQuery.trim()) params.set("q", searchQuery);
    if (!showOnlyForSale && saleFilter !== "all") params.set("status", saleFilter);
    if (activeFilter) {
      const commodityKeys = commodityFilterKeys(activeFilter);
      if (commodityKeys) params.set("commodity", commodityKeys[0]);
      else params.set("type", activeFilter === FOSSILS_GEMSTONES_TYPE ? "specimens" : activeFilter.toLowerCase());
    }
    const search = params.toString();
    const url = `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`;
    if (url !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.replaceState(window.history.state, "", url);
    }
    saveList(window.scrollY);
  }, [urlRead, searchQuery, saleFilter, activeFilter, showOnlyForSale]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        saveList(window.scrollY);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  // Cards: every top-level project with its sub-projects.
  const entries = useMemo(() => {
    const byId = new Map(projects.map((p) => [p.id, p]));
    return projects
      .filter((p) => p.type !== "subproject")
      .map((project) => ({
        project,
        subs: (project.subProjectIds || [])
          .map((id) => byId.get(id))
          .filter((sub): sub is (typeof projects)[number] => Boolean(sub)),
      }));
  }, [projects]);
  type Entry = (typeof entries)[number];

  const effectiveSale: SaleFilter = showOnlyForSale ? "for-sale" : saleFilter;
  const query = searchQuery.trim().toLowerCase();

  // A card matches the search, a filter or a sale status when the project or one of its
  // sub-projects does (for sale = the project or any sub-project is).
  const matchesSearch = ({ project, subs }: Entry) =>
    !query ||
    [project, ...subs].some(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.summary.toLowerCase().includes(query) ||
        p.region.toLowerCase().includes(query) ||
        searchableTags(p, locale).some((tag) => tag.toLowerCase().includes(query)),
    );
  const matchesFilter = ({ project, subs }: Entry, filter: string | null) =>
    !filter || [project, ...subs].some((p) => matchesListingFilter(p, filter));
  const matchesSale = ({ project, subs }: Entry, sale: SaleFilter) => {
    if (sale === "all") return true;
    const available = !!project.isForSale || subs.some((sub) => sub.isForSale);
    return sale === "for-sale" ? available : !available;
  };

  const searched = entries.filter(matchesSearch);
  const filteredProjects = searched
    .filter((e) => matchesFilter(e, activeFilter) && matchesSale(e, effectiveSale))
    .map((e) => e.project);

  // Sidebar counts: what each option would show, keeping the search and the other filter.
  const countWith = (filter: string | null, sale: SaleFilter) =>
    searched.filter((e) => matchesFilter(e, filter) && matchesSale(e, sale)).length;
  const saleCounts: Record<SaleFilter, number> = {
    all: countWith(activeFilter, "all"),
    "for-sale": countWith(activeFilter, "for-sale"),
    sold: countWith(activeFilter, "sold"),
  };
  const commodityOptions: FilterOption[] = COMMODITY_FILTERS.map((f) => ({
    value: f.filter,
    label: commodityFilterLabel(f.filter, locale),
    symbol: COMMODITIES[f.keys[0]].symbol,
    count: countWith(f.filter, effectiveSale),
  }));
  const specimenGroup: FilterOption = {
    value: FOSSILS_GEMSTONES_TYPE,
    label: t.filters.allSpecimens,
    count: countWith(FOSSILS_GEMSTONES_TYPE, effectiveSale),
  };
  const specimenOptions: FilterOption[] = SPECIMEN_TAGS.map((tag) => ({
    value: tag,
    label: t.filters.specimenLabels[tag] ?? tag,
    count: countWith(tag, effectiveSale),
  }));

  const isSpecimenFilter = (filter: string) =>
    filter === FOSSILS_GEMSTONES_TYPE || SPECIMEN_TAGS.includes(filter);
  const filterLabel = (filter: string) =>
    filter === FOSSILS_GEMSTONES_TYPE
      ? t.controls.fossilsAgatesGems
      : (t.filters.specimenLabels[filter] ?? commodityFilterLabel(filter, locale));

  // Active filters (the mobile button's badge leaves out the search, which stays visible there).
  const filterCount = (activeFilter ? 1 : 0) + (!showOnlyForSale && saleFilter !== "all" ? 1 : 0);
  const activeCount = filterCount + (query ? 1 : 0);
  const resetFilters = () => {
    setActiveFilter(null);
    setSaleFilter("all");
    setSearchQuery("");
  };

  const filterPanel = (withSearch: boolean) => (
    <ProjectsFilterPanel
      t={t}
      withSearch={withSearch}
      search={searchQuery}
      onSearch={setSearchQuery}
      withStatus={!showOnlyForSale}
      sale={saleFilter}
      onSale={setSaleFilter}
      saleCounts={saleCounts}
      active={activeFilter}
      onActive={setActiveFilter}
      commodities={commodityOptions}
      specimenGroup={specimenGroup}
      specimens={specimenOptions}
    />
  );

  // Exports exactly what's displayed: current search, tag/type and sale filters, in display order.
  const exportCsv = () => {
    if (filteredProjects.length === 0) return;
    const rows = filteredProjects.map((project) => ({
      id: project.id,
      title: project.title,
      path: getLocalizedPath(`/projects/${project.id}`, locale),
      // Same availability rule as the card badge (the project or any of its sub-projects).
      forSale:
        !!project.isForSale ||
        (project.subProjectIds || []).some((id) => projects.find((sub) => sub.id === id)?.isForSale),
      region: project.region,
      // The project's own commodities plus its sub-projects', primary first, in the page's language.
      commodities: Array.from(
        new Set(
          [project, ...(project.subProjectIds || []).map((id) => projects.find((sub) => sub.id === id))]
            .flatMap((p) => p?.commodities ?? [])
            .map((key) => commodityLabel(key, locale)),
        ),
      ),
    }));
    const sale = showOnlyForSale || saleFilter === "for-sale" ? "for-sale" : saleFilter === "sold" ? "sold" : null;
    const type = activeFilter === FOSSILS_GEMSTONES_TYPE ? "fossils-agates-gemstones" : activeFilter;
    downloadCsv(
      buildProjectsCsv(rows),
      csvFileName([type, sale, searchQuery.trim() ? "search" : null, locale === "en" ? null : locale]),
    );
  };

  const matchingOtherProjectsCount = useMemo(() => {
    if (!searchQuery.trim()) return 0;
    const query = searchQuery.toLowerCase();
    return otherProjects.filter(
      (p) =>
        p["Group Name"]?.toLowerCase().includes(query) ||
        p["Map Number"]?.toLowerCase().includes(query) ||
        p["Commodity / Theme"]?.toLowerCase().includes(query) ||
        p["Brief Project Summary"]?.toLowerCase().includes(query) ||
        p.Titles?.toLowerCase().includes(query) ||
        p.Owners?.toLowerCase().includes(query)
    ).length;
  }, [searchQuery]);

  return (
    <div
      className={`min-h-screen w-full bg-background text-foreground selection:bg-primary selection:text-white ${inter.className}`}
    >
      <div
        className="pointer-events-none fixed inset-0 z-50 hidden opacity-[0.03] mix-blend-overlay md:block"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_80%_80%_at_50%_0%,#000_40%,transparent_100%)]" />

      <main className="relative z-10 mx-auto max-w-[90rem] px-4 py-12 md:px-10 md:py-16">
        <header className="mb-8 border-b border-border pb-8 md:mb-10 md:pb-10">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div
                className={`mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-primary ${mono.className}`}
              >
                <Database className="h-3 w-3" />
                {showOnlyForSale ? t.header.propertyRegistry : t.header.assetDatabase}
              </div>
              <h1 className="text-3xl font-extrabold uppercase tracking-tighter leading-[0.88] md:text-5xl xl:text-6xl">
                {showOnlyForSale ? (
                  <>
                    {t.header.propertiesTitleLine1}
                    <br />
                    {t.header.propertiesTitleLine2}
                  </>
                ) : (
                  <>
                    {t.header.projectsTitleLine1}
                    <br />
                    {t.header.projectsTitleLine2}
                  </>
                )}
              </h1>

              <Link
                href={getLocalizedPath("/map", locale)}
                className="group mt-5 inline-flex items-center gap-3 border border-primary/40 bg-card/70 px-4 py-3 backdrop-blur-sm transition-all hover:border-primary hover:bg-primary/10"
              >
                <div className="flex h-9 w-9 items-center justify-center border border-primary/40 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-black">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div
                    className={`text-[10px] uppercase tracking-[0.22em] text-primary ${mono.className}`}
                  >
                    {t.header.spatialAccess}
                  </div>
                  <div className="mt-1 text-xs font-extrabold uppercase tracking-[0.18em] text-white md:text-sm">
                    {t.header.viewOnMap}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </Link>
              <Link
                href={getLocalizedPath("/other-projects", locale)}
                className="group mt-5 inline-flex items-center gap-3 border border-primary/40 bg-card/70 px-4 py-3 backdrop-blur-sm transition-all hover:border-primary hover:bg-primary/10"
              >
                <div className="flex h-9 w-9 items-center justify-center border border-primary/40 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-black">
                  <FolderKanban className="h-4 w-4" />
                </div>
                <div>
                  <div className="mt-1 text-xs font-extrabold uppercase tracking-[0.18em] text-white md:text-sm">
                    {t.header.moreProjects}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </Link>
            </div>
            {showOnlyForSale ? (
              <div
                className={`max-w-md border border-primary/30 bg-card/80 p-4 backdrop-blur-sm text-xs uppercase tracking-[0.18em] leading-relaxed text-zinc-100 md:text-sm ${mono.className}`}
              >
                {t.header.propertiesSubtitle}
              </div>
            ) : (
              <PartnerNoticeRotator />
            )}
          </div>
        </header>

        {/* Below lg: search and a Filters button (opens the drawer), sticky under the site header. */}
        <div className="sticky top-16 z-30 -mx-4 mb-6 flex items-center gap-2 border-b border-border bg-background/90 px-4 py-3 backdrop-blur-md md:-mx-10 md:px-10 lg:hidden">
          <SearchBox
            className="min-w-0 flex-1"
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder={t.controls.searchPlaceholder}
          />
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={filtersOpen}
            aria-label={filterCount > 0 ? `${t.filters.open} (${filterCount})` : t.filters.open}
            className={`inline-flex shrink-0 items-center gap-2 border px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${mono.className} ${
              filterCount > 0
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card text-white hover:border-primary hover:text-primary"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden min-[400px]:inline">{t.filters.open}</span>
            {filterCount > 0 && (
              <span className="bg-primary px-1.5 py-0.5 text-[9px] font-extrabold text-black tabular-nums">
                {filterCount}
              </span>
            )}
          </button>
        </div>

        <div className="lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)] lg:items-start lg:gap-10">
          {/* lg and up: filters in a sticky left sidebar. */}
          <aside className="hidden lg:sticky lg:top-24 lg:block" aria-label={t.filters.title}>
            <div className="max-h-[calc(100svh-7rem)] overflow-y-auto overscroll-contain border border-border bg-card/60 backdrop-blur-sm [scrollbar-width:thin]">
              <div className="sticky top-0 z-10 border-b border-border bg-card/95 px-4 py-3 backdrop-blur-md">
                <FilterPanelHeader
                  title={t.filters.title}
                  activeCount={activeCount}
                  resetLabel={t.filters.reset}
                  onReset={resetFilters}
                />
              </div>
              <div className="p-4">{filterPanel(true)}</div>
            </div>
          </aside>

          <div className="min-w-0">

            <div
              className={`mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3 text-[10px] tracking-[0.18em] uppercase text-[#666] md:text-xs ${mono.className}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span>
                  {t.controls.displayingRecords.replace("{count}", String(filteredProjects.length))}
                </span>
                {saleFilter === "for-sale" && (
                  <span className="inline-flex items-center gap-1.5 border border-secondary/50 bg-secondary/15 px-2 py-0.5 text-[9px] font-bold text-secondary">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse" />
                    {t.controls.forSaleOnlyBadge}
                    <button
                      type="button"
                      onClick={() => setSaleFilter("all")}
                      className="ml-1 text-secondary/70 hover:text-white transition-colors"
                      title="Remove filter"
                    >
                      ×
                    </button>
                  </span>
                )}
                {saleFilter === "sold" && (
                  <span className="inline-flex items-center gap-1.5 border border-amber-500/50 bg-amber-500/15 px-2 py-0.5 text-[9px] font-bold text-amber-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                    {t.controls.soldOnlyBadge}
                    <button
                      type="button"
                      onClick={() => setSaleFilter("all")}
                      className="ml-1 text-amber-500/70 hover:text-white transition-colors"
                      title="Remove filter"
                    >
                      ×
                    </button>
                  </span>
                )}
                {activeFilter && (
                  <span className="inline-flex items-center gap-1.5 border border-primary/50 bg-primary/15 px-2 py-0.5 text-[9px] font-bold text-primary">
                    {`${isSpecimenFilter(activeFilter) ? t.controls.typePrefix : t.controls.tagPrefix} ${filterLabel(activeFilter)}`}
                    <button
                      type="button"
                      onClick={() => setActiveFilter(null)}
                      className="ml-1 text-primary/70 hover:text-white transition-colors"
                      title="Remove filter"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline">
                  SYSTEM STATUS: {filteredProjects.length > 0 ? t.controls.systemStatusOnline : t.controls.systemStatusNoMatch}
                </span>
                <button
                  type="button"
                  onClick={exportCsv}
                  disabled={filteredProjects.length === 0}
                  title={t.controls.exportCsvTitle.replace("{count}", String(filteredProjects.length))}
                  className="inline-flex items-center gap-1.5 border border-primary/40 bg-primary/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-primary transition-colors hover:border-primary hover:bg-primary hover:text-black disabled:pointer-events-none disabled:opacity-40"
                >
                  <Download className="h-3.5 w-3.5" />
                  {t.controls.exportCsv}
                </button>
              </div>
            </div>

            {/* Phones: one compact row per project (thumbnail + title). From sm: cards in as many ~18rem
                columns as fit (2 on tablets/laptops, 3 beside the sidebar on wide screens). */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(17.5rem,1fr))] sm:gap-4 xl:gap-5">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => {
                  const isProjectAvailable =
                    project.isForSale ||
                    (project.subProjectIds || []).some((id) => projects.find((sub) => sub.id === id)?.isForSale);
                  const subs = (project.subProjectIds || []).flatMap((subId) => {
                    const sub = projects.find((p) => p.id === subId);
                    return sub ? [{ id: subId, title: sub.title, href: getLocalizedPath(`/projects/${subId}`, locale) }] : [];
                  });
                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="group relative flex h-full flex-row overflow-hidden border border-accent bg-card transition-colors duration-500 hover:border-primary sm:flex-col">
                        <Link
                          href={getLocalizedPath(`/projects/${project.id}`, locale)}
                          aria-label={`View details for ${project.title}`}
                          className="absolute inset-0 z-10"
                        />

                        <div
                          className={`hidden items-center justify-between gap-2 border-b border-accent bg-background px-3 py-2 text-[9px] font-bold tracking-widest uppercase sm:flex ${mono.className}`}
                        >
                          <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                            <Target className="h-3 w-3" />
                            ID_{project.id}
                          </span>
                          <span className="flex min-w-0 items-center gap-1 text-primary">
                            <MapPin className="h-3 w-3 shrink-0" />
                            <span className="truncate">{project.region}</span>
                          </span>
                        </div>

                        {/* Phones: square-ish thumbnail on the left, as tall as the row. */}
                        <div className="relative min-h-28 w-28 shrink-0 overflow-hidden border-r border-accent bg-black sm:aspect-video sm:min-h-0 sm:w-full sm:border-r-0 sm:border-b">
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div
                            className={`absolute top-2.5 left-2.5 hidden px-1.5 py-0.5 sm:block text-[8px] font-bold tracking-widest uppercase ${
                              isProjectAvailable
                                ? "border border-secondary bg-secondary text-black shadow-[0_0_10px_var(--color-secondary)]"
                                : "border border-amber-500 bg-amber-500 text-black shadow-[0_0_10px_rgba(245,158,11,0.5)]"
                            } ${mono.className}`}
                          >
                            {isProjectAvailable ? t.card.availableForAcquisition : t.card.sold}
                          </div>
                          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.05)_50%)] bg-size-[100%_4px] mix-blend-overlay" />
                        </div>

                        {/* No z-index here: the card-wide link above stays clickable over the text;
                            the buttons inside (read more, sub-projects, share) sit at z-20. */}
                        <div className="flex min-w-0 grow flex-col bg-card p-3 sm:p-4">
                          {/* Phones only: status and region (the header strip and image badge are hidden). */}
                          <div
                            className={`mb-1.5 flex items-center gap-2 text-[9px] font-bold tracking-widest uppercase sm:hidden ${mono.className}`}
                          >
                            <span
                              className={`inline-flex shrink-0 items-center gap-1 ${isProjectAvailable ? "text-secondary" : "text-amber-500"}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${isProjectAvailable ? "bg-secondary" : "bg-amber-500"}`}
                              />
                              {isProjectAvailable ? t.controls.forSale : t.card.sold}
                            </span>
                            <span className="flex min-w-0 items-center gap-1 text-primary">
                              <MapPin className="h-3 w-3 shrink-0" />
                              <span className="truncate">{project.region}</span>
                            </span>
                          </div>

                          <h3 className="mb-1.5 line-clamp-2 text-sm leading-tight font-extrabold tracking-tight uppercase transition-colors group-hover:text-primary sm:mb-2 sm:text-base md:text-lg">
                            {highlightMatch(project.title, searchQuery)}
                          </h3>

                          <ExpandableSummary
                            text={project.summary}
                            readMore={t.card.readMore}
                            showLess={t.card.showLess}
                            clampClassName="line-clamp-3"
                            wrapperClassName="mb-3 hidden sm:block"
                            className={`text-xs uppercase leading-relaxed text-muted-foreground ${mono.className}`}
                          >
                            {highlightMatch(project.summary, searchQuery)}
                          </ExpandableSummary>

                          <CardSubProjectList
                            label={t.card.clientProjects}
                            subs={subs}
                            showAll={!!query}
                            moreLabel={t.card.moreSubProjects}
                            lessLabel={t.card.showLess}
                            renderTitle={(title) => highlightMatch(title, searchQuery)}
                            // Phones list sub-projects only while searching (to show the match);
                            // otherwise the row's last line gives their count.
                            className={query ? "" : "hidden sm:block"}
                          />

                          {/* Phones only: id and sub-project count at the bottom of the row. */}
                          <div
                            className={`mt-auto flex items-center gap-1.5 text-[9px] tracking-widest text-muted-foreground uppercase sm:hidden ${mono.className}`}
                          >
                            <span className="shrink-0">ID_{project.id}</span>
                            {subs.length > 0 && !query && (
                              <span className="truncate text-primary/80">
                                · {subs.length} {t.card.clientProjects}
                              </span>
                            )}
                          </div>

                          <div className="mt-auto hidden items-center justify-between gap-2 border-t border-accent pt-3 sm:flex">
                            <div className="flex min-w-0 gap-1.5">
                              {displayTags(project, locale).slice(0, 2).map((tag) => (
                                <span
                                  key={tag}
                                  className={`max-w-[7rem] truncate border border-border px-1.5 py-0.5 text-[8px] uppercase tracking-widest text-[#666] ${mono.className}`}
                                >
                                  {tag}
                                </span>
                              ))}
                              {displayTags(project, locale).length > 2 && (
                                <span
                                  className={`shrink-0 border border-border px-1.5 py-0.5 text-[8px] uppercase tracking-widest text-[#666] ${mono.className}`}
                                >
                                  +{displayTags(project, locale).length - 2}
                                </span>
                              )}
                            </div>
                            <div className="flex shrink-0 items-center gap-1.5">
                              <ShareProjectButton
                                path={getLocalizedPath(`/projects/${project.id}`, locale)}
                                title={project.title}
                                region={project.region}
                                image={project.image}
                                labels={t.card.share}
                                className="h-8! w-8!"
                              />
                              <div className="flex h-8 w-8 items-center justify-center border border-border text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-black">
                                <ArrowUpRight className="h-4 w-4" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {filteredProjects.length > 0 && (
              <div className="mt-14 flex flex-col items-center justify-between gap-6 border border-border bg-card/40 p-6 backdrop-blur-sm md:flex-row md:p-8">
                <div>
                  <div
                    className={`flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-primary ${mono.className}`}
                  >
                    <FolderKanban className="h-3.5 w-3.5" />
                    {t.extendedArchive.badge}
                  </div>
                  <h4 className="mt-1 text-lg font-extrabold uppercase tracking-tight text-white md:text-xl">
                    {t.extendedArchive.heading}
                  </h4>
                  <p
                    className={`mt-1 text-xs uppercase tracking-widest text-muted-foreground ${mono.className}`}
                  >
                    {t.extendedArchive.description.replace("{count}", String(otherProjects.length))}
                  </p>
                </div>
                <Link
                  href={getLocalizedPath("/other-projects", locale)}
                  className={`group inline-flex shrink-0 items-center gap-3 border border-primary bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-black transition-all hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(234,179,8,0.25)] ${mono.className}`}
                >
                  <FolderKanban className="h-4 w-4" />
                  <span>{t.extendedArchive.buttonText}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            )}

            {/* Private, off-market listings (Chris, 2026-12-16): shown whether or not the filters match anything. */}
            <div className="mb-14 mt-6 flex flex-col items-center justify-between gap-6 border border-dashed border-primary/40 bg-primary/5 p-6 md:flex-row md:p-8">
              <div>
                <div
                  className={`flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-primary ${mono.className}`}
                >
                  <LockKeyhole className="h-3.5 w-3.5" />
                  {t.privateListings.badge}
                </div>
                <h4 className="mt-1 text-lg font-extrabold uppercase tracking-tight text-white md:text-xl">
                  {t.privateListings.heading}
                </h4>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {t.privateListings.description}
                </p>
              </div>
              <Link
                href={getLocalizedPath("/contact", locale)}
                className={`group inline-flex shrink-0 items-center gap-3 border border-primary px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-primary transition-all hover:bg-primary hover:text-black ${mono.className}`}
              >
                <span>{t.privateListings.buttonText}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {filteredProjects.length === 0 && (
              <div className="flex w-full flex-col items-center justify-center border border-border bg-card/60 p-8 py-20 text-center backdrop-blur-sm md:p-12 md:py-28">
                <div className="relative mb-6 flex h-20 w-20 items-center justify-center border border-dashed border-primary/40 bg-primary/5">
                  <Target className="h-10 w-10 animate-pulse text-primary/70" />
                </div>
                <h3 className="mb-3 text-2xl font-extrabold uppercase tracking-tight text-white md:text-3xl">
                  {t.noResults.heading}
                </h3>

                {searchQuery.trim() ? (
                  <div className="max-w-xl space-y-2">
                    <p
                      className={`text-xs uppercase tracking-widest leading-relaxed text-muted-foreground md:text-sm ${mono.className}`}
                    >
                      {t.noResults.noMatch.replace("{query}", searchQuery)}
                    </p>
                    {matchingOtherProjectsCount > 0 ? (
                      <p
                        className={`text-xs uppercase tracking-widest text-secondary font-bold md:text-sm ${mono.className}`}
                      >
                        {t.noResults.matchingInOther
                          .replace("{count}", String(matchingOtherProjectsCount))
                          .replace(
                            "{recordsText}",
                            matchingOtherProjectsCount === 1
                              ? locale === "fr"
                                ? "dossier"
                                : locale === "es"
                                ? "registro"
                                : "record"
                              : locale === "fr"
                              ? "dossiers"
                              : locale === "es"
                              ? "registros"
                              : "records"
                          )}
                      </p>
                    ) : (
                      <p
                        className={`text-xs uppercase tracking-widest text-muted-foreground/80 ${mono.className}`}
                      >
                        {t.noResults.checkBroader}
                      </p>
                    )}
                  </div>
                ) : (
                  <p
                    className={`max-w-md text-xs uppercase tracking-widest leading-relaxed text-muted-foreground md:text-sm ${mono.className}`}
                  >
                    {t.noResults.modifySearch}
                  </p>
                )}

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href={
                      searchQuery.trim()
                        ? getLocalizedPath(`/other-projects?search=${encodeURIComponent(searchQuery.trim())}`, locale)
                        : getLocalizedPath("/other-projects", locale)
                    }
                    className={`group inline-flex items-center gap-3 border border-primary bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-black transition-all hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(234,179,8,0.25)] ${mono.className}`}
                  >
                    <FolderKanban className="h-4 w-4" />
                    <span>
                      {searchQuery.trim() && matchingOtherProjectsCount > 0
                        ? t.noResults.viewInOther.replace("{count}", String(matchingOtherProjectsCount))
                        : t.noResults.displayOther}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setActiveFilter(null);
                      setSaleFilter("all");
                    }}
                    className={`border border-border bg-card/80 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-muted-foreground transition-all hover:border-primary hover:text-primary ${mono.className}`}
                  >
                    {t.noResults.resetQuery}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <FilterDrawer
          open={filtersOpen}
          onClose={closeFilters}
          title={t.filters.title}
          closeLabel={t.filters.close}
          header={
            <FilterPanelHeader
              title={t.filters.title}
              activeCount={filterCount}
              resetLabel={t.filters.reset}
              onReset={() => {
                setActiveFilter(null);
                setSaleFilter("all");
              }}
            />
          }
          footer={
            <button
              type="button"
              onClick={closeFilters}
              className={`w-full border border-primary bg-primary px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-black transition-colors hover:bg-primary/90 ${mono.className}`}
            >
              {t.filters.showResults.replace("{count}", String(filteredProjects.length))}
            </button>
          }
        >
          {filterPanel(false)}
        </FilterDrawer>
      </main>
    </div>
  );
}
