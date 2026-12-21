// Tags for Next's cross-request data cache (unstable_cache). revalidateProjectPages() in revalidateProjects.ts clears
// them whenever projects or sample maps change (dashboard, admin approval, POST /api/revalidate, npm run revalidate).
export const PROJECTS_CACHE_TAG = "projects";
export const SAMPLE_MAPS_CACHE_TAG = "sample-maps";

/** Fallback lifetime of cached database reads, in seconds, in case a change was made without revalidating. */
export const DB_CACHE_SECONDS = 86400;
