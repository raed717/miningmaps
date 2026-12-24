import { NextResponse, type NextRequest } from "next/server";
import { COUNTRY_LANGUAGES, countriesConfigured, getCountries, type CountryLanguage } from "@/lib/countries";

/**
 * GET /api/countries?lang=en|es|fr: the country list for the country pickers, from ONE (onde.earth).
 * The secret key stays on the server; the list is cached for a day here and in the browser/CDN.
 * 503 when ONE isn't configured or is down: the pickers then fall back to a plain text box.
 */
export async function GET(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get("lang") ?? "en";
  const language: CountryLanguage = (COUNTRY_LANGUAGES as readonly string[]).includes(lang) ? (lang as CountryLanguage) : "en";

  if (!countriesConfigured()) {
    return NextResponse.json({ error: "Country list is not configured" }, { status: 503 });
  }
  try {
    const countries = await getCountries(language);
    return NextResponse.json(
      { countries },
      { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" } }
    );
  } catch (e) {
    console.error("[countries]", (e as Error).message);
    return NextResponse.json({ error: "Country list unavailable" }, { status: 503 });
  }
}
