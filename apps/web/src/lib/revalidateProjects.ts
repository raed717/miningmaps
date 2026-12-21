import { revalidatePath, revalidateTag } from "next/cache";
import { PROJECTS_CACHE_TAG, SAMPLE_MAPS_CACHE_TAG } from "@/lib/cacheTags";

const LOCALE_PREFIXES = ["", "/es", "/fr"];

/**
 * Purges cached pages after projects change: each id's page in every language, then every page of
 * the three catch-all routes (home previews, /projects, /map) and the project sitemap.
 * Returns the project paths it purged.
 */
export function revalidateProjectPages(ids: readonly string[] = []): string[] {
  // The pages read Neon through unstable_cache (projectsRepo.ts, sampleMapsRepo.ts): clear that first, or the
  // purged pages would be rebuilt from the old cached data.
  revalidateTag(PROJECTS_CACHE_TAG);
  revalidateTag(SAMPLE_MAPS_CACHE_TAG);
  const paths: string[] = [];
  for (const id of ids) {
    for (const prefix of LOCALE_PREFIXES) {
      const path = `${prefix}/projects/${id}`;
      revalidatePath(path);
      paths.push(path);
    }
  }
  revalidatePath("/(en)/[[...slug]]", "page");
  revalidatePath("/es/[[...slug]]", "page");
  revalidatePath("/fr/[[...slug]]", "page");
  revalidatePath("/sitemap-projects.xml");
  return paths;
}
