// Client space (migration 050): roles, provider applications and property submissions.
// Client-safe: shared by the /provider and /admin pages and their API routes, so the forms and the
// server validate exactly the same way. Keep the lists in sync with the CHECK constraints in 050.
import { z } from "zod";
import { COMMODITIES, type CommodityKey } from "@/lib/projectCommodities";

export const ROLES = ["client", "provider", "admin"] as const;
export type Role = (typeof ROLES)[number];

export const PROVIDER_TYPES = {
  owner: "Owner (I hold the claims / material)",
  broker: "Broker or agent",
  prospector: "Prospector",
  dealer: "Gem or specimen dealer",
  other: "Other",
} as const;
export type ProviderType = keyof typeof PROVIDER_TYPES;

export const LISTING_TYPES = {
  claims: "Mineral claims",
  mines: "Mines & mineral properties",
  gemstones: "Gemstones",
  specimens: "Mineral specimens",
  fossils: "Fossils",
  other: "Other",
} as const;
export type ListingType = keyof typeof LISTING_TYPES;

/** What a provider can submit (projects.category, minus map_portfolio, which is our own work). */
export const SUBMISSION_CATEGORIES = {
  mineral_property: "Mineral property (claims, prospect, mine)",
  gemstone: "Gemstones",
  mineral_specimen: "Mineral specimens",
  fossil: "Fossils",
  real_estate: "Real estate",
} as const;
export type SubmissionCategory = keyof typeof SUBMISSION_CATEGORIES;

export const CURRENCIES = ["USD", "CAD", "EUR", "AUD", "GBP"] as const;

/**
 * Commodity checkboxes on the submission form, in Chris's order (2026-12-12): these first, then any other
 * known commodity, then aggregate. The form adds an "Other" box after aggregate (free text, otherCommodities).
 */
const FORM_COMMODITIES_FIRST: CommodityKey[] = [
  "gold", "silver", "copper", "tungsten", "antimony", "uranium", "cobalt", "platinum", "palladium",
  "molybdenum", "rare_earths", "tin", "lithium", "zinc", "iron",
];
export const FORM_COMMODITY_ORDER: CommodityKey[] = [
  ...FORM_COMMODITIES_FIRST,
  ...(Object.keys(COMMODITIES) as CommodityKey[]).filter((k) => k !== "aggregate" && !FORM_COMMODITIES_FIRST.includes(k)),
  "aggregate",
];

// ---- commission offered (migration 056): a percentage of the sale price, or a fixed amount in the
// property's currency. Percentages take at most 2 decimals (3.33 is fine, 3.333 isn't).
export const COMMISSION_TYPES = { percent: "Percentage of the sale price", fixed: "Fixed price (flat rate)" } as const;
export type CommissionType = keyof typeof COMMISSION_TYPES;
export const COMMISSION_SUGGESTIONS = [2, 3, 5, 7.5, 10] as const;
/** Below this asking price (in the property's currency), commissions of 3% or less aren't accepted. */
export const LOW_PRICE_LIMIT = 100_000;
export const LOW_PRICE_MAX_REFUSED_PERCENT = 3;

export function percentRefusedForPrice(percent: number, askingPrice: number) {
  return askingPrice > 0 && askingPrice < LOW_PRICE_LIMIT && percent <= LOW_PRICE_MAX_REFUSED_PERCENT;
}

export const hasAtMostTwoDecimals = (n: number) => Math.abs(n * 100 - Math.round(n * 100)) < 1e-6;

/** "5%" or "2,500 USD flat". */
export function formatCommission(
  s: { commissionType?: string | null; commissionPercent?: string | number | null; commissionAmount?: string | number | null },
  currency: string
) {
  return s.commissionType === "fixed"
    ? `${formatPrice(s.commissionAmount ?? 0, currency)} flat`
    : `${Number(s.commissionPercent)}%`;
}

/** What Adamson Geomatics earns if the property sells at the asking price. */
export function commissionShare(
  s: { commissionType?: string | null; commissionPercent?: string | number | null; commissionAmount?: string | number | null },
  askingPrice: string | number
) {
  return s.commissionType === "fixed" ? Number(s.commissionAmount) : (Number(askingPrice) * Number(s.commissionPercent)) / 100;
}

export const STATUSES = ["pending", "approved", "rejected"] as const;
export type ReviewStatus = (typeof STATUSES)[number];

// ---- uploaded files (migration 051). Photos are re-encoded as JPEG in the browser (src/lib/compressPhoto.ts).
export const MAX_PHOTOS = 10;
export const MAX_DOCUMENTS = 5;
export const MAX_PHOTO_BYTES = 3 * 1024 * 1024;
export const MAX_DOCUMENT_BYTES = 10 * 1024 * 1024;

export type FileKind = "photo" | "document";

/** Accepted documents by extension. The content type always comes from here, never from the browser. */
export const DOCUMENT_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  kmz: "application/vnd.google-earth.kmz",
  kml: "application/vnd.google-earth.kml+xml",
  zip: "application/zip", // shapefiles: .shp, .dbf, .shx and .prj together
};

export function fileExtensionOf(name: string) {
  return /\.([a-z0-9]+)$/i.exec(name.trim())?.[1].toLowerCase() ?? "";
}

export function formatBytes(bytes: number) {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1).replace(".0", "")} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/** "4 photos, 1 document"; empty when there are no files. */
export function fileCounts(photos: number, documents: number) {
  const part = (n: number, word: string) => (n ? [`${n} ${word}${n === 1 ? "" : "s"}`] : []);
  return [...part(photos, "photo"), ...part(documents, "document")].join(", ");
}

/** Why a file can't be uploaded, or null. Checked in the browser and again on the server. */
export function fileProblem(kind: FileKind, name: string, size: number): string | null {
  if (size <= 0) return "The file is empty";
  if (kind === "photo") return size > MAX_PHOTO_BYTES ? `Photos can be ${formatBytes(MAX_PHOTO_BYTES)} at most` : null;
  if (!DOCUMENT_TYPES[fileExtensionOf(name)]) {
    return "Use PDF, Word, Excel, KMZ, KML, or a ZIP with your shapefile";
  }
  return size > MAX_DOCUMENT_BYTES ? `Documents can be ${formatBytes(MAX_DOCUMENT_BYTES)} at most` : null;
}

export const uploadRequestSchema = z.object({
  kind: z.enum(["photo", "document"]),
  name: z.string().trim().min(1).max(200),
  size: z.number().int().positive(),
});

const fileIds = (max: number, what: string) =>
  z
    .array(z.uuid())
    .max(max, `You can add up to ${max} ${what}`)
    .default([])
    .transform((ids) => Array.from(new Set(ids)));

const keys = <T extends Record<string, unknown>>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];
const commodityKeys = Object.keys(COMMODITIES) as [CommodityKey, ...CommodityKey[]];

/**
 * Buyers must go through Adamson Geomatics, so text that ends up on a public listing may not carry
 * the seller's contact details. Returns why the text is refused, or null.
 */
export function findContactDetails(text: string): string | null {
  if (/[\w.+-]+@[\w-]+(\.[\w-]+)+/.test(text)) return "an email address";
  if (/(https?:\/\/|www\.)\S+/i.test(text)) return "a web link";
  const phone = text.match(/\+?\d[\d ().-]{7,}\d/g)?.find((m) => {
    const digits = m.replace(/\D/g, "");
    return digits.length >= 9 && digits.length <= 15 && /[ ().-]/.test(m) && !/^\d{1,3}(,\d{3})+$/.test(m);
  });
  if (phone) return "a phone number";
  return null;
}

const publicText = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `${label} is required`)
    .max(max, `${label} is too long (max ${max} characters)`)
    .superRefine((v, ctx) => {
      const found = findContactDetails(v);
      if (found)
        ctx.addIssue({
          code: "custom",
          message: `${label} contains ${found}. Contact details and links can't appear on a listing (buyers go through us); put links in the links field at the bottom.`,
        });
    });

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : null));

export const providerRequestSchema = z.object({
  providerType: z.enum(keys(PROVIDER_TYPES)),
  listingTypes: z.array(z.enum(keys(LISTING_TYPES))).min(1, "Choose at least one type of listing"),
  company: optionalText(200),
  website: optionalText(300),
  phone: optionalText(50),
  country: z.string().trim().min(2, "Country is required").max(100),
  motivation: z.string().trim().min(20, "Tell us a little more (at least 20 characters)").max(3000),
  listingsDescription: z.string().trim().min(20, "Describe what you want to list (at least 20 characters)").max(3000),
});
export type ProviderRequestInput = z.input<typeof providerRequestSchema>;

const coordinate = (min: number, max: number) =>
  z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? null : Number(v)),
    z.number().min(min).max(max).nullable()
  );

/** An optional amount: "" or missing = null; otherwise a positive number with at most 2 decimals. */
const optionalAmount = (label: string, max: number, maxMessage = `${label} is too large`) =>
  z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? null : typeof v === "string" ? Number(v.trim()) : v),
    z
      .number({ message: `${label} must be a number` })
      .gt(0, `${label} must be more than 0`)
      .max(max, maxMessage)
      .refine(hasAtMostTwoDecimals, "Use at most 2 decimals (e.g. 3.33)")
      .nullable()
  );

export const submissionSchema = z
  .object({
    title: publicText("Title", 5, 160),
    category: z.enum(keys(SUBMISSION_CATEGORIES)),
    commodities: z.array(z.enum(commodityKeys)).max(8).default([]),
    // Commodities not in the list ("Other" box); shown on the listing, so no contact details.
    otherCommodities: z
      .string()
      .trim()
      .max(200, "Other commodities is too long (max 200 characters)")
      .optional()
      .transform((v) => (v ? v : null))
      .refine((v) => !v || !findContactDetails(v), "Other commodities can't contain contact details or links"),
    location: publicText("Location", 2, 200),
    country: z.string().trim().min(2, "Country is required").max(100),
    latitude: coordinate(-90, 90),
    longitude: coordinate(-180, 180),
    claimNumbers: optionalText(500),
    area: optionalText(100),
    description: publicText("Description", 40, 8000),
    askingPrice: z.preprocess((v) => Number(v), z.number().positive("Asking price must be more than 0").max(1e12)),
    currency: z.enum(CURRENCIES),
    commissionType: z.enum(keys(COMMISSION_TYPES)).default("percent"),
    commissionPercent: optionalAmount("Commission", 100, "Commission can't be more than 100%"),
    commissionAmount: optionalAmount("Commission amount", 1e12),
    photoLinks: optionalText(2000),
    documentLinks: optionalText(2000),
    photoIds: fileIds(MAX_PHOTOS, "photos"),
    documentIds: fileIds(MAX_DOCUMENTS, "documents"),
  })
  // Cross-field commission rules. `when: () => true` runs them even if another field has an error, so the
  // form shows every problem at once; each check guards its own inputs.
  .refine((d) => d.commissionType !== "percent" || typeof d.commissionPercent === "number", {
    path: ["commissionPercent"],
    message: "Choose a commission or type one in",
    when: () => true,
  })
  .refine(
    (d) =>
      d.commissionType !== "percent" ||
      typeof d.commissionPercent !== "number" ||
      typeof d.askingPrice !== "number" ||
      !percentRefusedForPrice(d.commissionPercent, d.askingPrice),
    {
      path: ["commissionPercent"],
      message: `For asking prices under ${LOW_PRICE_LIMIT.toLocaleString("en-US")}, the commission must be more than ${LOW_PRICE_MAX_REFUSED_PERCENT}%`,
      when: () => true,
    }
  )
  .refine((d) => d.commissionType !== "fixed" || typeof d.commissionAmount === "number", {
    path: ["commissionAmount"],
    message: "Enter the commission amount",
    when: () => true,
  })
  .refine(
    (d) =>
      d.commissionType !== "fixed" ||
      typeof d.commissionAmount !== "number" ||
      typeof d.askingPrice !== "number" ||
      d.commissionAmount < d.askingPrice,
    { path: ["commissionAmount"], message: "The commission must be less than the asking price", when: () => true }
  )
  // Keep only the value that matches the type (the table's CHECK requires it).
  .transform((d) => ({
    ...d,
    commissionPercent: d.commissionType === "percent" ? d.commissionPercent : null,
    commissionAmount: d.commissionType === "fixed" ? d.commissionAmount : null,
  }));
export type SubmissionInput = z.input<typeof submissionSchema>;

export function formatPrice(amount: number | string, currency: string) {
  const n = Number(amount);
  return `${n.toLocaleString("en-US", { maximumFractionDigits: 2 })} ${currency}`;
}

/** First message of a zod error, for a one-line toast; field errors go next to the fields. */
export function firstIssue(error: z.ZodError) {
  return error.issues[0]?.message ?? "Please check the form";
}

export const PROJECT_ID_PATTERN = /^[a-z]{2,5}-\d{3}$/;
