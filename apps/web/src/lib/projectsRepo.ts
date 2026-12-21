// Server-only: reads projects from Neon. Never import this from a "use client" file.
//
// Neon bills data transfer, and every page used to download the whole table (all sections and translations,
// ~1.3 MB) even to show one project or to answer a 404: 27.5 GB in Dec 2026 and a blocked database. So:
// - a project page reads only its own row (getStoredProject);
// - lists, map and home read summaries without sections, with only that language's translations;
// - "does this project exist" reads only the ids;
// - every read goes through unstable_cache (shared across requests, builds and the three languages), tagged
//   PROJECTS_CACHE_TAG and cleared by revalidateProjectPages() whenever projects change.
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { neon } from "@neondatabase/serverless";
import { DB_CACHE_SECONDS, PROJECTS_CACHE_TAG } from "@/lib/cacheTags";
import type { Project, ProjectSection, ProjectSummary, QuickFact } from "@/lib/projectTypes";
import type { Locale } from "@/lib/i18n/types";
import { toProjectCategory } from "@/lib/projectCategories";
import { toCommodityKeys } from "@/lib/projectCommodities";

type ProjectRow = {
  id: string;
  type: string | null;
  category: string | null;
  /** jsonb array (via to_jsonb), or null before migration 039. */
  commodities: unknown[] | null;
  title: string;
  summary: string | null;
  region: string | null;
  image: string | null;
  latitude: number | null;
  longitude: number | null;
  is_for_sale: boolean;
  date: string | null;
  author: string | null;
  contact_email: string | null;
  parent_project_id: string | null;
  tags: string[] | null;
  sub_project_ids: string[] | null;
  quick_facts: QuickFact[] | null;
  sections: ProjectSection[] | null;
  translations: ProjectTranslations | null;
};

/**
 * Per-locale overrides stored in projects.translations, e.g. { "fr": { title, summary, region, tags,
 * quick_facts, sections } }. quick_facts and sections are matched by index to the English arrays;
 * a null entry (or a missing / empty-string field) keeps the English value. tags replace the list.
 */
type ProjectTranslation = {
  title?: string;
  summary?: string;
  region?: string;
  date?: string;
  tags?: string[];
  quick_facts?: (Partial<QuickFact> | null)[];
  quickFacts?: (Partial<QuickFact> | null)[];
  sections?: (Record<string, unknown> | null)[];
};
type ProjectTranslations = Partial<Record<Locale, ProjectTranslation>>;

/** Project as loaded from the DB, with every language. Never sent to the client as-is. */
type StoredProject = Project & { translations?: ProjectTranslations };

/** Empty arrays become undefined, matching projectData.ts where those fields are simply absent. */
function optionalList<T>(list: T[] | null): T[] | undefined {
  return list && list.length > 0 ? list : undefined;
}

// Map DB nulls to the optional (undefined) fields the Project type expects.
function rowToProject(row: ProjectRow): StoredProject {
  return {
    id: row.id,
    type: row.type === "subproject" ? "subproject" : "project",
    category: toProjectCategory(row.category),
    commodities: toCommodityKeys(row.commodities),
    title: row.title,
    summary: row.summary ?? "",
    region: row.region ?? "",
    image: row.image ?? "",
    coordinates: [row.latitude ?? 0, row.longitude ?? 0],
    sections: row.sections ?? [],
    isForSale: row.is_for_sale,
    quickFacts: optionalList(row.quick_facts),
    date: row.date ?? undefined,
    author: row.author ?? undefined,
    contactEmail: row.contact_email ?? undefined,
    tags: optionalList(row.tags),
    parentProjectId: row.parent_project_id ?? undefined,
    subProjectIds: optionalList(row.sub_project_ids),
    translations: row.translations ?? undefined,
  };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Overlays a translation onto the English value: objects merge key by key, arrays by index
 * (keeping the English length), and null / undefined / "" keep the English value.
 * A section's `type` is never overridden.
 */
function overlay<T>(base: T, translated: unknown): T {
  if (translated === null || translated === undefined || translated === "") return base;
  if (Array.isArray(base)) {
    if (!Array.isArray(translated)) return base;
    return base.map((item, i) => overlay(item, translated[i])) as T;
  }
  if (isPlainObject(base)) {
    if (!isPlainObject(translated)) return base;
    const merged: Record<string, unknown> = { ...base };
    for (const [key, value] of Object.entries(translated)) {
      if (key === "type") continue;
      merged[key] = key in base ? overlay(base[key], value) : value;
    }
    return merged as T;
  }
  if (base === undefined || base === null) return translated as T;
  return typeof translated === typeof base ? (translated as T) : base;
}

/** The project in the requested language (English fields where no translation exists), without the translations blob. */
function localizeProject({ translations, ...project }: StoredProject, locale: Locale): Project {
  const t = locale === "en" ? undefined : translations?.[locale];
  if (!t) return project;
  return {
    ...project,
    title: overlay(project.title, t.title),
    summary: overlay(project.summary, t.summary),
    region: overlay(project.region, t.region),
    date: overlay(project.date, t.date),
    tags: Array.isArray(t.tags) && t.tags.length > 0 ? t.tags : project.tags,
    // Filters use English tag names; keep them when the displayed tags are translated.
    tagKeys: Array.isArray(t.tags) && t.tags.length > 0 ? project.tags : undefined,
    quickFacts: project.quickFacts && overlay(project.quickFacts, t.quick_facts ?? t.quickFacts),
    sections: overlay(project.sections, t.sections),
  };
}

const MAX_ATTEMPTS = 3;

/**
 * Runs a query, retrying short outages (e.g. a compute waking up), then throws.
 *
 * Never fall back to projectData.ts or an older list here. A project missing from that list looks
 * deleted, so its page becomes a 404 that Vercel keeps until a deploy or POST /api/revalidate.
 * When this throws, Next keeps serving the last good version of the page and tries again later.
 */
async function withRetry<T>(query: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await query();
    } catch (err) {
      if (attempt >= MAX_ATTEMPTS) {
        console.error(`Neon query failed after ${MAX_ATTEMPTS} attempts`, err);
        throw err;
      }
      await new Promise((r) => setTimeout(r, 400 * attempt));
    }
  }
}

function getSql() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL is not set");
  return neon(databaseUrl);
}

/** One project with every language, or null. Shared across requests until the projects cache is cleared. */
const getStoredProject = cache(
  unstable_cache(
    async (id: string): Promise<StoredProject | null> => {
      const sql = getSql();
      const rows = (await withRetry(
        () => sql`
          SELECT id, type, category, title, summary, region, image, latitude, longitude, is_for_sale,
                 date, author, contact_email, parent_project_id, tags, sub_project_ids,
                 quick_facts, sections, translations,
                 -- Read through to_jsonb so the query also works before migration 039 adds the column.
                 to_jsonb(p) -> 'commodities' AS commodities
          FROM projects p
          WHERE id = ${id}
        `,
      )) as ProjectRow[];
      return rows[0] ? rowToProject(rows[0]) : null;
    },
    ["project-by-id-v1"],
    { tags: [PROJECTS_CACHE_TAG], revalidate: DB_CACHE_SECONDS },
  ),
);

/** Every project id in display order (404 checks and static params). */
const getProjectIds = cache(
  unstable_cache(
    async (): Promise<string[]> => {
      const sql = getSql();
      const rows = await withRetry(() => sql`SELECT id FROM projects ORDER BY sort_order NULLS LAST, created_at, id`);
      return rows.map((r) => r.id as string);
    },
    ["project-ids-v1"],
    { tags: [PROJECTS_CACHE_TAG], revalidate: DB_CACHE_SECONDS },
  ),
);

type SummaryRow = Omit<ProjectRow, "sections"> & { preview_image: string | null };

/**
 * List/map/home data in one language: no sections (only the first section image, as preview_image) and only
 * that language's translations, without their sections.
 */
const getSummaryRows = cache(
  unstable_cache(
    async (locale: Locale): Promise<SummaryRow[]> => {
      const sql = getSql();
      return (await withRetry(
        () => sql`
          SELECT id, type, category, title, summary, region, image, latitude, longitude, is_for_sale,
                 date, author, contact_email, parent_project_id, tags, sub_project_ids, quick_facts,
                 to_jsonb(p) -> 'commodities' AS commodities,
                 CASE WHEN jsonb_typeof(translations -> ${locale}) = 'object'
                      THEN jsonb_build_object(${locale}::text, (translations -> ${locale}) - 'sections') END AS translations,
                 (SELECT s ->> 'image'
                    FROM jsonb_array_elements(CASE WHEN jsonb_typeof(sections) = 'array' THEN sections ELSE '[]'::jsonb END)
                         WITH ORDINALITY AS t(s, n)
                   WHERE jsonb_typeof(s) = 'object' AND coalesce(s ->> 'image', '') <> ''
                   ORDER BY n LIMIT 1) AS preview_image
          FROM projects p
          ORDER BY sort_order NULLS LAST, created_at, id
        `,
      )) as SummaryRow[];
    },
    ["project-summaries-v1"],
    { tags: [PROJECTS_CACHE_TAG], revalidate: DB_CACHE_SECONDS },
  ),
);

/** Lightweight id + last-modified list for the projects sitemap. */
export async function getProjectSitemapEntries(): Promise<{ id: string; updatedAt: Date }[]> {
  const sql = getSql();
  const rows = await withRetry(
    () => sql`SELECT id, updated_at FROM projects ORDER BY sort_order NULLS LAST, created_at, id`,
  );
  return rows.map((r) => ({ id: r.id as string, updatedAt: new Date(r.updated_at as string) }));
}

/** Every project id in display order. */
export async function getAllProjectIds(): Promise<string[]> {
  return getProjectIds();
}

/** Whether a project with this id exists (reads only the cached id list). */
export async function projectExists(id: string): Promise<boolean> {
  return (await getProjectIds()).includes(id);
}

/** Project cards for lists, the map and the home page, in the given language (English where untranslated). */
export async function getProjectSummaries(locale: Locale = "en"): Promise<ProjectSummary[]> {
  return (await getSummaryRows(locale)).map((row) => {
    const { sections: _sections, ...project } = localizeProject(rowToProject({ ...row, sections: [] }), locale);
    return { ...project, previewImage: row.preview_image || project.image };
  });
}

export async function getProject(id: string, locale: Locale = "en"): Promise<Project | undefined> {
  const project = await getStoredProject(id);
  return project ? localizeProject(project, locale) : undefined;
}
