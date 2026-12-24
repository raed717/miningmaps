// Server only (reads ONDE_SECRET_KEY): never import from a client component.
import { unstable_cache } from "next/cache";

/** One country as the browser needs it. `name` is English: it is what forms store in the database. */
export type Country = {
  code: string; // ISO 3166-1 alpha-2 (XK for Kosovo)
  name: string; // English name, stored in project_submissions.country / provider_requests.country
  label: string; // name in the requested language (same as name for en)
  flag: string; // https://flags.onde.earth/xx.svg (free, no key, no lookup counted)
};

export const COUNTRY_LANGUAGES = ["en", "es", "fr"] as const;
export type CountryLanguage = (typeof COUNTRY_LANGUAGES)[number];

const ONDE_COUNTRIES_URL = "https://api.onde.earth/v1/countries";
/** The list only changes when ONE releases a new dataset; refresh it daily. One refresh = one ONE lookup. */
const COUNTRIES_CACHE_SECONDS = 86400;

type OndeFeature = {
  properties: { code: string; name: string; names?: Record<string, string>; flag?: { svg?: string } };
};

export function countriesConfigured() {
  return Boolean(process.env.ONDE_SECRET_KEY);
}

async function fetchCountries(language: CountryLanguage): Promise<Country[]> {
  const key = process.env.ONDE_SECRET_KEY;
  if (!key) throw new Error("ONDE_SECRET_KEY is not set");
  const url = new URL(ONDE_COUNTRIES_URL);
  // English first so `names.en` is always there to store; worldview stays ONE's default (us) everywhere.
  url.searchParams.set("languages", language === "en" ? "en" : `en,${language}`);
  const res = await fetch(url, { headers: { Authorization: `Bearer ${key}` }, cache: "no-store" });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { code?: string; detail?: string };
    throw new Error(`ONE countries ${res.status} ${body.code ?? ""} ${body.detail ?? ""}`.trim());
  }
  const json = (await res.json()) as { features?: OndeFeature[] };
  const countries = (json.features ?? []).map(({ properties: p }) => {
    const name = p.names?.en ?? p.name;
    return {
      code: p.code,
      name,
      label: p.names?.[language] ?? name,
      flag: p.flag?.svg ?? `https://flags.onde.earth/${p.code.toLowerCase()}.svg`,
    };
  });
  if (countries.length < 200) throw new Error(`ONE countries: only ${countries.length} returned`);
  return countries.sort((a, b) => a.label.localeCompare(b.label, language));
}

/** Country list from ONE (onde.earth), cached across requests for a day. Throws if ONE is unreachable. */
export const getCountries = unstable_cache(fetchCountries, ["onde-countries-v1"], {
  revalidate: COUNTRIES_CACHE_SECONDS,
  tags: ["countries"],
});
