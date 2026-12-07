// What a property is explored or mined for: projects.commodities (migration 039). Client-safe.
// The column stores these keys, primary commodity first. Keep the list in sync with the table's
// CHECK constraint (projects_commodities_check) and the dashboard's COMMODITIES list.
import type { Locale } from "@/lib/i18n/types";

type Labels = Record<Locale, string>;

export const COMMODITIES = {
  gold: { symbol: "Au", label: { en: "Gold", fr: "Or", es: "Oro" } },
  silver: { symbol: "Ag", label: { en: "Silver", fr: "Argent", es: "Plata" } },
  copper: { symbol: "Cu", label: { en: "Copper", fr: "Cuivre", es: "Cobre" } },
  zinc: { symbol: "Zn", label: { en: "Zinc", fr: "Zinc", es: "Zinc" } },
  lead: { symbol: "Pb", label: { en: "Lead", fr: "Plomb", es: "Plomo" } },
  nickel: { symbol: "Ni", label: { en: "Nickel", fr: "Nickel", es: "Níquel" } },
  cobalt: { symbol: "Co", label: { en: "Cobalt", fr: "Cobalt", es: "Cobalto" } },
  platinum: { symbol: "Pt", label: { en: "Platinum", fr: "Platine", es: "Platino" } },
  palladium: { symbol: "Pd", label: { en: "Palladium", fr: "Palladium", es: "Paladio" } },
  molybdenum: { symbol: "Mo", label: { en: "Molybdenum", fr: "Molybdène", es: "Molibdeno" } },
  uranium: { symbol: "U", label: { en: "Uranium", fr: "Uranium", es: "Uranio" } },
  lithium: { symbol: "Li", label: { en: "Lithium", fr: "Lithium", es: "Litio" } },
  bismuth: { symbol: "Bi", label: { en: "Bismuth", fr: "Bismuth", es: "Bismuto" } },
  cadmium: { symbol: "Cd", label: { en: "Cadmium", fr: "Cadmium", es: "Cadmio" } },
  tungsten: { symbol: "W", label: { en: "Tungsten", fr: "Tungstène", es: "Tungsteno" } },
  antimony: { symbol: "Sb", label: { en: "Antimony", fr: "Antimoine", es: "Antimonio" } },
  gallium: { symbol: "Ga", label: { en: "Gallium", fr: "Gallium", es: "Galio" } },
  tin: { symbol: "Sn", label: { en: "Tin", fr: "Étain", es: "Estaño" } },
  iron: { symbol: "Fe", label: { en: "Iron", fr: "Fer", es: "Hierro" } },
  thorium: { symbol: "Th", label: { en: "Thorium", fr: "Thorium", es: "Torio" } },
  rare_earths: { symbol: "REE", label: { en: "Rare earths", fr: "Terres rares", es: "Tierras raras" } },
  aggregate: { symbol: "Agg", label: { en: "Aggregate", fr: "Granulats", es: "Áridos" } },
} as const satisfies Record<string, { symbol: string; label: Labels }>;

export type CommodityKey = keyof typeof COMMODITIES;

export function isCommodityKey(value: unknown): value is CommodityKey {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(COMMODITIES, value);
}

/** Known keys only, duplicates dropped, order kept (primary first). */
export function toCommodityKeys(values: unknown): CommodityKey[] {
  return Array.isArray(values) ? Array.from(new Set(values.filter(isCommodityKey))) : [];
}

export function commodityLabel(key: CommodityKey, locale: Locale = "en"): string {
  return COMMODITIES[key].label[locale] ?? COMMODITIES[key].label.en;
}

/**
 * Commodity buttons on /projects and /map, in display order. `filter` is the value kept in the
 * pages' activeFilter (English, as before, so CSV file names and map colours keep working);
 * `keys` are the commodities it matches. "Platinum" covers the platinum-group pair.
 */
export const COMMODITY_FILTERS = [
  { filter: "Gold", keys: ["gold"] },
  { filter: "Silver", keys: ["silver"] },
  { filter: "Copper", keys: ["copper"] },
  { filter: "Platinum", keys: ["platinum", "palladium"] },
  { filter: "Cobalt", keys: ["cobalt"] },
  { filter: "Nickel", keys: ["nickel"] },
  { filter: "Uranium", keys: ["uranium"] },
  { filter: "Lithium", keys: ["lithium"] },
  { filter: "Tungsten", keys: ["tungsten"] },
] as const satisfies readonly { filter: string; keys: readonly CommodityKey[] }[];

const FILTER_KEYS = new Map<string, readonly CommodityKey[]>(COMMODITY_FILTERS.map((f) => [f.filter, f.keys]));

/** Button text for a commodity filter in the page's language. */
export function commodityFilterLabel(filter: string, locale: Locale): string {
  const keys = FILTER_KEYS.get(filter);
  return keys ? commodityLabel(keys[0], locale) : filter;
}

/** Commodity keys a filter matches, or undefined when `filter` isn't a commodity filter. */
export function commodityFilterKeys(filter: string): readonly CommodityKey[] | undefined {
  return FILTER_KEYS.get(filter);
}
