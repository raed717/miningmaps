import type { Locale } from "@/lib/i18n/types";
import { COMMODITIES, commodityLabel, type CommodityKey } from "@/lib/projectCommodities";

/**
 * Tags to match filters against. Filters ("Agates"…) are English keys, while `tags` may be
 * translated on /es and /fr, so prefer the English `tagKeys` the server keeps alongside.
 * Commodity and category filters don't use tags (see projectCategories.ts).
 */
export function filterTags(project: { tags?: string[]; tagKeys?: string[] }): string[] {
  return project.tagKeys ?? project.tags ?? [];
}

type Tagged = { tags?: string[]; tagKeys?: string[]; commodities?: readonly CommodityKey[] };

/**
 * Words free-text search matches: translated and English tags, plus each commodity's name in
 * English and the page's language and its symbol. Commodities live in projects.commodities, not
 * in tags (migration 040 removed the old commodity tags), so "gold", "oro" or "Au" still find them.
 */
export function searchableTags(project: Tagged, locale: Locale = "en"): string[] {
  const commodities = (project.commodities ?? []).flatMap((key) => [
    commodityLabel(key, "en"),
    commodityLabel(key, locale),
    COMMODITIES[key].symbol,
  ]);
  return [...(project.tags ?? []), ...(project.tagKeys ?? []), ...commodities];
}

/**
 * Chips shown for a project: its commodities (primary first, in the page's language), then its
 * tags. A tag that repeats a commodity name is dropped.
 */
export function displayTags(project: Tagged, locale: Locale): string[] {
  const commodities = (project.commodities ?? []).map((key) => commodityLabel(key, locale));
  const seen = new Set(commodities.map((c) => c.toLowerCase()));
  return [...commodities, ...(project.tags ?? []).filter((tag) => !seen.has(tag.toLowerCase()))];
}
