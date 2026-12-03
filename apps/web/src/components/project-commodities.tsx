import Link from "next/link";
import { mono } from "@/lib/fonts";
import type { Locale } from "@/lib/i18n/types";
import { getLocalizedPath } from "@/lib/i18n/navigation";
import {
  COMMODITIES,
  COMMODITY_FILTERS,
  commodityLabel,
  type CommodityKey,
} from "@/lib/projectCommodities";

/** Commodities that have a button on /projects, so a tile can link to that filtered list. */
const FILTERABLE = new Set<CommodityKey>(COMMODITY_FILTERS.flatMap((f) => [...f.keys]));

/**
 * A project's commodities (projects.commodities) as periodic-table tiles, primary first, on the
 * project detail page. Tiles for metals with a /projects filter link to that list
 * (`/projects?commodity=gold`); the others (zinc, lead…) are plain tiles.
 */
export function ProjectCommodities({
  commodities,
  locale,
  labels,
}: {
  commodities: readonly CommodityKey[];
  locale: Locale;
  labels: { title: string; primary: string; viewAll: string };
}) {
  if (commodities.length === 0) return null;

  return (
    <div className="flex flex-col">
      <span className="mb-2 text-xs text-muted-foreground">{labels.title}</span>
      <ul className={`grid grid-cols-[repeat(auto-fill,minmax(4.75rem,1fr))] gap-1.5 ${mono.className}`}>
        {commodities.map((key, index) => {
          const name = commodityLabel(key, locale);
          const primary = index === 0;
          const tile = (
            <>
              <span className="flex items-start justify-between gap-1">
                <span
                  className={`text-lg font-extrabold leading-none tracking-tight transition-colors ${
                    primary ? "text-secondary" : "text-zinc-200 group-hover/tile:text-secondary"
                  }`}
                >
                  {COMMODITIES[key].symbol}
                </span>
                {primary && (
                  <span className="bg-secondary px-1 py-px text-[8px] font-extrabold uppercase tracking-wider text-black">
                    {labels.primary}
                  </span>
                )}
              </span>
              <span
                className={`mt-1.5 truncate text-[9px] font-bold uppercase tracking-[0.14em] ${
                  primary ? "text-white" : "text-muted-foreground"
                }`}
              >
                {name}
              </span>
            </>
          );
          const className = `group/tile flex h-full min-h-14 flex-col justify-between border px-2 pt-1.5 pb-2 transition-colors ${
            primary
              ? "border-secondary bg-secondary/10"
              : "border-border bg-background/60"
          }`;
          return (
            <li key={key} className={`min-w-0 ${primary ? "col-span-2" : ""}`}>
              {FILTERABLE.has(key) ? (
                <Link
                  href={`${getLocalizedPath("/projects", locale)}?commodity=${key}`}
                  title={labels.viewAll.replace("{name}", name)}
                  aria-label={labels.viewAll.replace("{name}", name)}
                  className={`${className} hover:border-secondary/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary`}
                >
                  {tile}
                </Link>
              ) : (
                <div title={name} className={className}>
                  {tile}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
