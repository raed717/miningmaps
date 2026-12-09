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

export const STATUSES = ["pending", "approved", "rejected"] as const;
export type ReviewStatus = (typeof STATUSES)[number];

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
          message: `${label} contains ${found}. Contact details and links can't appear on a listing (buyers go through us); put links in the photo or document fields.`,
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

export const submissionSchema = z.object({
  title: publicText("Title", 5, 160),
  category: z.enum(keys(SUBMISSION_CATEGORIES)),
  commodities: z.array(z.enum(commodityKeys)).max(8).default([]),
  location: publicText("Location", 2, 200),
  country: z.string().trim().min(2, "Country is required").max(100),
  latitude: coordinate(-90, 90),
  longitude: coordinate(-180, 180),
  claimNumbers: optionalText(500),
  area: optionalText(100),
  description: publicText("Description", 40, 8000),
  askingPrice: z.preprocess((v) => Number(v), z.number().positive("Asking price must be more than 0").max(1e12)),
  currency: z.enum(CURRENCIES),
  commissionPercent: z.preprocess(
    (v) => Number(v),
    z
      .number({ message: "Commission is required" })
      .gt(0, "Commission must be more than 0%")
      .max(100, "Commission can't be more than 100%")
  ),
  photoLinks: optionalText(2000),
  documentLinks: optionalText(2000),
});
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
