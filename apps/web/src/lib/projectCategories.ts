// What a listing is: projects.category (migrations 037/038). Client-safe.
// Independent of `type`, which only says project vs sub-project. Keep in sync with the table's
// CHECK constraint (projects_category_check) and the dashboard's CATEGORIES list.
import { filterTags } from "@/lib/projectTags";
import { commodityFilterKeys, type CommodityKey } from "@/lib/projectCommodities";

export const PROJECT_CATEGORIES = [
  "mineral_property", // claims, prospects, mines (hard-rock and placer)
  "gemstone", // cut, rough and lapidary stones (spinel, ruby, agate, lapis…)
  "mineral_specimen", // whole crystals and specimens for collectors
  "fossil",
  "real_estate",
  "map_portfolio", // mapping / GIS work done for clients, not a listing
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export function toProjectCategory(value: string | null | undefined): ProjectCategory {
  return (PROJECT_CATEGORIES as readonly string[]).includes(value ?? "")
    ? (value as ProjectCategory)
    : "mineral_property";
}

/** Tag-bar button that groups every fossil, agate, gemstone and specimen listing. */
export const SPECIMENS_FILTER = "Fossils, Agates & Gemstones";

/** Sub-buttons of that group. The labels are also the `?type=` URL values (lowercased). */
export const SPECIMEN_FILTERS = ["Fossils", "Agates", "Gemstones"] as const;

const SPECIMEN_CATEGORIES: readonly ProjectCategory[] = ["gemstone", "mineral_specimen", "fossil"];

/**
 * Filters answered by the category instead of tags. "Agates" has no category of its own
 * (agates are gemstones), so it stays a tag filter, as do the metal filters.
 */
const CATEGORY_FILTERS: Record<string, readonly ProjectCategory[]> = {
  [SPECIMENS_FILTER]: SPECIMEN_CATEGORIES,
  Gemstones: ["gemstone", "mineral_specimen"],
  Fossils: ["fossil"],
};

type Filterable = {
  category?: ProjectCategory;
  commodities?: readonly CommodityKey[];
  tags?: string[];
  tagKeys?: string[];
};

/** True when `filter` is matched on the category rather than on tags. */
export function isCategoryFilter(filter: string): boolean {
  return filter in CATEGORY_FILTERS;
}

export function isSpecimenListing(p: Filterable): boolean {
  return !!p.category && SPECIMEN_CATEGORIES.includes(p.category);
}

/**
 * Whether one project (not its sub-projects) matches a tag-bar filter:
 * specimen filters -> category, commodity filters (Gold, Copper…) -> projects.commodities,
 * anything else -> English tags.
 */
export function matchesListingFilter(p: Filterable, filter: string): boolean {
  const categories = CATEGORY_FILTERS[filter];
  if (categories) return !!p.category && categories.includes(p.category);
  const commodities = commodityFilterKeys(filter);
  if (commodities) return !!p.commodities?.some((c) => commodities.includes(c));
  const wanted = filter.toLowerCase();
  return filterTags(p).some((t) => t.toLowerCase() === wanted);
}

/**
 * Whether a sub-project is judged on its own data for `filter`. Every row has a category, so
 * category filters always use the sub-project's own; for commodity and tag filters a sub-project
 * with none of its own (e.g. sub-002 "Lexington") inherits its parent's, as on the map before.
 */
export function hasOwnFilterData(sub: Filterable, filter: string): boolean {
  if (isCategoryFilter(filter)) return true;
  if (commodityFilterKeys(filter)) return (sub.commodities?.length ?? 0) > 0;
  return filterTags(sub).length > 0;
}
