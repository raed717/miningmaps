// Builds the public listing for an approved provider submission (server-only).
// English only: es/fr fall back to English until the listing is translated (projects.translations).
// Provider identity and commission go only into "privateContact", never into public fields.
import { SUBMISSION_CATEGORIES, formatCommission, formatPrice, type SubmissionCategory } from "@/lib/clientSpace";

export type SubmissionRow = {
  id: string;
  title: string;
  category: SubmissionCategory;
  commodities: string[];
  location: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
  claim_numbers: string | null;
  area: string | null;
  description: string;
  asking_price: string;
  currency: string;
  commission_percent: string | null;
  // Added by migration 056 (absent on rows read before it runs: treated as a percentage).
  commission_type?: string | null;
  commission_amount?: string | null;
  other_commodities?: string | null;
  photo_links: string | null;
  document_links: string | null;
  provider_name: string | null;
  provider_email: string | null;
};

export const OUR_EMAIL = "chris@miningpropertymaps.com";

/** Card summary suggestion: the description's first ~280 characters, cut at a sentence or word. */
export function suggestSummary(description: string): string {
  const text = description.replace(/\s+/g, " ").trim();
  if (text.length <= 280) return text;
  const cut = text.slice(0, 280);
  const sentence = cut.lastIndexOf(". ");
  return sentence > 120 ? cut.slice(0, sentence + 1) : cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

export function buildListing(s: SubmissionRow, opts: { title: string; summary: string; photos: string[]; approvedBy: string }) {
  const price = formatPrice(s.asking_price, s.currency);
  const region = `${s.location}, ${s.country}`;
  const categoryLabel = SUBMISSION_CATEGORIES[s.category].replace(/ \(.*\)$/, "");

  const paragraphs = s.description
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);

  const sections = [
    ...paragraphs.map((content, i) => ({ type: "paragraph", ...(i === 0 ? { heading: "Overview" } : {}), content })),
    // The first photo is also the card image at the top of the page, so a single photo needs no gallery.
    ...(opts.photos.length > 1
      ? [
          {
            type: "ImageGallery",
            heading: "Photos",
            images: opts.photos.map((src, i) => ({ src, alt: `${opts.title} - photo ${i + 1}` })),
          },
        ]
      : []),
    {
      type: "paragraph",
      heading: "Acquisition Terms",
      content: `Price: ${price}. For details or to arrange a purchase, contact ${OUR_EMAIL}.`,
    },
  ];

  const quickFacts = [
    { label: "Type", value: categoryLabel },
    { label: "Location", value: region },
    ...(s.other_commodities ? [{ label: "Other Commodities", value: s.other_commodities }] : []),
    ...(s.claim_numbers ? [{ label: "Claims / Titles", value: s.claim_numbers }] : []),
    ...(s.area ? [{ label: "Size", value: s.area }] : []),
    { label: "Price", value: price },
  ];

  const tags = [categoryLabel, s.country, "For Sale"];

  const privateContact = [
    `Provider (website account): ${s.provider_name ?? "?"} <${s.provider_email ?? "?"}>.`,
    `Commission offered: ${formatCommission(
      { commissionType: s.commission_type, commissionPercent: s.commission_percent, commissionAmount: s.commission_amount },
      s.currency
    )} if sold. Asking ${price}.`,
    `Submission #${s.id}, approved ${new Date().toISOString().slice(0, 10)} by ${opts.approvedBy}. Uploaded files: see the submission on /admin.`,
    s.photo_links ? `Photos: ${s.photo_links}` : null,
    s.document_links ? `Documents: ${s.document_links}` : null,
    "Keep the provider's name and contact details off the public listing.",
  ]
    .filter(Boolean)
    .join(" ");

  return { title: opts.title, summary: opts.summary, region, sections, quickFacts, tags, privateContact };
}
