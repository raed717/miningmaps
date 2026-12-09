#!/usr/bin/env node
// Builds a MiningMaps listing migration (migrations/NNN_*.sql) from a JSON spec.
//
//   node build-listing-sql.mjs <spec.json> <out.sql>
//
// The spec format is documented in ../references/spec-format.md. The script refuses to write the
// file when something would break the page or leak a private contact:
//   - es/fr not index-aligned with en (tags, quick facts, sections, rows, bullets, images, links)
//   - unknown section type, missing required section fields, table rows of the wrong width
//   - commodity or category not in the CHECK lists, malformed id
//   - images not on our Cloudinary account (unless allow_external_images is set, with a reason)
//   - any "forbidden" term (owner/broker name, company, domain, phone), any email address other than
//     chris@miningpropertymaps.com, or any phone-like number in the public text of any language
// Warnings (printed, not fatal) flag things worth a second look.
import { readFileSync, writeFileSync } from "node:fs";

const [specPath, outPath] = process.argv.slice(2);
if (!specPath || !outPath) {
  console.error("usage: node build-listing-sql.mjs <spec.json> <out.sql>");
  process.exit(2);
}
const spec = JSON.parse(readFileSync(specPath, "utf8"));
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

// Keep in sync with migrations/039 (commodities CHECK) and 037 (category CHECK).
const COMMODITIES = ["gold", "silver", "copper", "zinc", "lead", "nickel", "cobalt", "platinum", "palladium", "molybdenum", "uranium", "lithium", "bismuth", "cadmium", "tungsten", "antimony", "gallium", "tin", "iron", "thorium", "rare_earths", "aggregate"];
const CATEGORIES = ["mineral_property", "gemstone", "mineral_specimen", "fossil", "real_estate", "map_portfolio"];
const SECTION_TYPES = ["paragraph", "bullet_list", "SimpleImage", "ImageGallery", "table", "PdfDocuments", "kuulaFrame", "DocumentRequest"];
const ROLES = ["owner", "broker", "agent", "other"];
const OUR_EMAIL = "chris@miningpropertymaps.com";
const CLOUDINARY = "https://res.cloudinary.com/dfytfu2jq/";
// Keys that are never translated: dropped from es/fr sections (the site keeps the English value).
const NON_TEXT_KEYS = new Set(["type", "image", "src", "url", "galleryType", "fileUrl", "kuulaFrame", "vimeoUrl", "youtubeUrl", "googleDriveUrl", "driveUrl"]);

const q = (s) => (s === null || s === undefined ? "NULL" : "'" + String(s).replace(/'/g, "''") + "'");
const num = (n) => (n === null || n === undefined ? "NULL" : String(Number(n)));
const j = (v) => {
  const t = JSON.stringify(v, null, 2);
  if (t.includes("$j$")) throw new Error("text contains $j$, which would end the dollar quote");
  return "$j$" + t + "$j$::jsonb";
};
const qf = (rows) => (rows || []).map((r) => (Array.isArray(r) ? { label: r[0], value: r[1] } : r));
const stripNonText = (v) => {
  if (Array.isArray(v)) return v.map(stripNonText);
  if (v && typeof v === "object") {
    const o = {};
    for (const [k, x] of Object.entries(v)) if (!NON_TEXT_KEYS.has(k)) o[k] = stripNonText(x);
    return o;
  }
  return v;
};

function checkSection(id, i, s) {
  const where = `${id} en section ${i} (${s.type})`;
  if (!SECTION_TYPES.includes(s.type)) return err(`${where}: unknown type; use one of ${SECTION_TYPES.join(", ")}`);
  const need = (cond, m) => cond || err(`${where}: ${m}`);
  switch (s.type) {
    case "paragraph": need(typeof s.content === "string" && s.content.trim(), "content must be a non-empty string"); break;
    case "bullet_list": need(Array.isArray(s.content) && s.content.length, "content must be a non-empty array"); need(s.heading, "needs a heading"); break;
    case "SimpleImage": need(s.image, "needs image"); break;
    case "ImageGallery": need(Array.isArray(s.images) && s.images.length && s.images.every((x) => x.src), "images[] each need src"); break;
    case "table":
      need(Array.isArray(s.headers) && Array.isArray(s.rows) && s.rows.length, "needs headers and rows");
      (s.rows || []).forEach((r, k) => need(r.length === s.headers.length, `row ${k} has ${r.length} cells, headers have ${s.headers.length}`));
      break;
    case "PdfDocuments": need(Array.isArray(s.documents) && s.documents.every((d) => d.fileUrl), "documents[] each need fileUrl"); break;
    case "kuulaFrame": need(s.kuulaFrame && s.kuulaFrame.src, "needs kuulaFrame.src"); break;
    case "DocumentRequest": need(s.title, "needs title (the document's name), or the card does not render"); break;
  }
}

function imageUrls(L) {
  const urls = [L.image];
  for (const s of L.en.sections) {
    if (s.image) urls.push(s.image);
    for (const im of s.images || []) urls.push(im.src);
  }
  return urls.filter(Boolean);
}

// Compare a translated value with the English one: same array lengths all the way down.
function aligned(en, tr, path, out) {
  if (tr === undefined || tr === null) return;
  if (Array.isArray(en)) {
    if (!Array.isArray(tr)) return out.push(`${path}: English is a list, translation is not`);
    if (en.length !== tr.length) return out.push(`${path}: ${en.length} items in English, ${tr.length} in translation`);
    en.forEach((e, i) => aligned(e, tr[i], `${path}[${i}]`, out));
  } else if (en && typeof en === "object") {
    for (const k of Object.keys(tr)) if (k in en) aligned(en[k], tr[k], `${path}.${k}`, out);
  }
}

const forbidden = (spec.forbidden || []).filter(Boolean);
function leakCheck(id, label, text) {
  for (const term of forbidden) if (text.toLowerCase().includes(term.toLowerCase())) err(`${id} ${label}: contains private term "${term}"`);
  for (const m of text.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) || []) if (m.toLowerCase() !== OUR_EMAIL) err(`${id} ${label}: email address "${m}" in public text`);
  for (const m of text.match(/(\+?\d[\d ().-]{8,}\d)/g) || []) {
    const digits = m.replace(/\D/g, "");
    // 10+ digits with separators typical of phone numbers; skip plain numbers like 1,000,000 or coordinates.
    if (digits.length >= 10 && /\d{3}[ .-]\d{3}[ .-]\d{4}|\(\d{3}\)/.test(m)) err(`${id} ${label}: phone-like number "${m.trim()}" in public text`);
  }
}

const listings = spec.listings || [];
if (!listings.length) err("spec has no listings");
const blocks = [];

for (const L of listings) {
  const id = L.id || "(no id)";
  if (!/^[a-z]{2,5}-\d{3}$/.test(L.id || "")) err(`${id}: id must look like bc-244 / co-002`);
  const category = L.category || "mineral_property";
  if (!CATEGORIES.includes(category)) err(`${id}: category "${category}" not in ${CATEGORIES.join(", ")}`);
  const commodities = L.commodities || [];
  for (const c of commodities) if (!COMMODITIES.includes(c)) err(`${id}: commodity "${c}" is not a key (put the mineral in tags instead)`);
  if (typeof L.lat !== "number" || typeof L.lon !== "number" || Math.abs(L.lat) > 90 || Math.abs(L.lon) > 180) err(`${id}: lat/lon must be numbers`);
  if (L.lon > 0 && /USA|Canada|EE\. UU\.|Colorado|Montana|British Columbia/i.test(L.en?.region || "")) warn(`${id}: positive longitude for a North American region; west longitudes are negative`);
  if (!L.image) err(`${id}: needs a card image`);
  if (!L.private_contact) warn(`${id}: no private_contact text (the dashboard shows this field)`);
  if (!L.en) { err(`${id}: missing en`); continue; }
  const en = L.en;
  for (const k of ["title", "region", "summary"]) if (!en[k]) err(`${id}: en.${k} missing`);
  if (!Array.isArray(en.sections) || !en.sections.length) { err(`${id}: en.sections missing`); continue; }
  en.sections.forEach((s, i) => checkSection(id, i, s));
  if (/price|asking|\$|cad|usd/i.test(JSON.stringify(en.quick_facts)) === false) warn(`${id}: no price in quick facts`);

  for (const url of imageUrls(L)) {
    if (!url.startsWith(CLOUDINARY)) {
      if (L.allow_external_images) warn(`${id}: external image ${url} (allowed: ${L.allow_external_images})`);
      else err(`${id}: image not on our Cloudinary: ${url}. Copy it to Cloudinary (a seller's site must not be linked), or set allow_external_images to a reason.`);
    }
  }

  const translations = {};
  for (const lang of ["es", "fr"]) {
    const t = L[lang];
    if (!t) { err(`${id}: missing ${lang} translation`); continue; }
    const out = [];
    if ((t.tags || []).length !== (en.tags || []).length) out.push(`tags: ${(en.tags || []).length} in English, ${(t.tags || []).length} in ${lang}`);
    if ((t.quick_facts || []).length !== (en.quick_facts || []).length) out.push(`quick_facts: ${(en.quick_facts || []).length} in English, ${(t.quick_facts || []).length} in ${lang}`);
    if ((t.sections || []).length !== en.sections.length) out.push(`sections: ${en.sections.length} in English, ${(t.sections || []).length} in ${lang}`);
    else aligned(en.sections, t.sections, "sections", out);
    for (const m of out) err(`${id} ${lang} misaligned: ${m}`);
    for (const k of ["title", "region", "summary"]) if (!t[k]) err(`${id}: ${lang}.${k} missing`);
    translations[lang] = { title: t.title, region: t.region, summary: t.summary, tags: t.tags, quick_facts: qf(t.quick_facts), sections: stripNonText(t.sections || []) };
  }

  const pub = { title: en.title, summary: en.summary, region: en.region, tags: en.tags, quick_facts: qf(en.quick_facts), sections: en.sections };
  leakCheck(id, "en", JSON.stringify(pub));
  for (const lang of Object.keys(translations)) leakCheck(id, lang, JSON.stringify(translations[lang]));
  for (const url of imageUrls(L)) for (const term of forbidden) if (url.toLowerCase().includes(term.toLowerCase())) err(`${id}: image URL contains private term "${term}" (rename the file in Cloudinary)`);

  let sql = `INSERT INTO projects
  (id, type, category, title, summary, region, image, latitude, longitude, is_for_sale, date, author,
   contact_email, tags, sub_project_ids, quick_facts, sections, translations, commodities, sort_order, "privateContact")
SELECT
  ${q(L.id)}, 'project', ${q(category)},
  ${q(en.title)},
  ${q(en.summary)},
  ${q(en.region)},
  ${q(L.image)},
  ${L.lat}, ${L.lon}, ${L.is_for_sale === false ? "false" : "true"}, ${q(L.date || spec.date)}, ${q(L.author || "Adamson Geomatics")}, ${q(L.contact_email || OUR_EMAIL)},
  ${j(en.tags || [])},
  '[]'::jsonb,
  ${j(qf(en.quick_facts))},
  ${j(en.sections)},
  ${j(translations)},
  ${commodities.length ? "ARRAY[" + commodities.map(q).join(", ") + "]::text[]" : "'{}'::text[]"},
  (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM projects),
  ${q(L.private_contact)}
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE id = ${q(L.id)});`;

  for (const link of L.contact_links || []) {
    const m = link.contact || {};
    const match = m.email ? `lower(c.email) = lower(${q(m.email)})` : m.name ? `c.name = ${q(m.name)}` : null;
    if (!match) { err(`${id}: contact_links entry needs contact.email or contact.name`); continue; }
    sql += `

INSERT INTO private.project_contacts (project_id, contact_id, commission_percent, source_url, notes)
SELECT ${q(L.id)}, c.id, ${num(link.commission_percent)}, ${q(link.source_url)}, ${q(link.notes)}
FROM private.listing_contacts c
WHERE ${match}
  AND EXISTS (SELECT 1 FROM projects WHERE id = ${q(L.id)})
ON CONFLICT (project_id, contact_id) DO NOTHING;`;
  }
  if (!(L.contact_links || []).length) warn(`${id}: not linked to any private contact`);
  blocks.push(sql);
}

// New private contacts go first, so the project_contacts links below can find them.
const contactBlocks = [];
for (const c of spec.new_contacts || []) {
  if (!c.name) { err("new_contacts entry needs name"); continue; }
  if (c.role && !ROLES.includes(c.role)) err(`contact ${c.name}: role must be one of ${ROLES.join(", ")}`);
  const exists = c.email ? `lower(email) = lower(${q(c.email)})` : `name = ${q(c.name)}`;
  contactBlocks.push(`INSERT INTO private.listing_contacts
  (name, company, role, email, phone, whatsapp, website, country, commission_percent, commission_terms, referred_by, source, notes)
SELECT
  ${q(c.name)}, ${q(c.company)}, ${q(c.role || "owner")}, ${q(c.email)}, ${q(c.phone)}, ${q(c.whatsapp)}, ${q(c.website)}, ${q(c.country)},
  ${num(c.commission_percent)}, ${q(c.commission_terms)}, ${q(c.referred_by)}, ${q(c.source)}, ${q(c.notes)}
WHERE NOT EXISTS (SELECT 1 FROM private.listing_contacts WHERE ${exists});`);
}

for (const w of warnings) console.warn("warning:", w);
if (errors.length) {
  for (const e of errors) console.error("ERROR:", e);
  console.error(`\n${errors.length} error(s); nothing written.`);
  process.exit(1);
}

const ids = listings.map((l) => l.id);
const header = (spec.header || []).map((l) => ("-- " + l).trimEnd()).join("\n");
const sql = `${header}
--
-- Generated from a JSON spec by .claude/skills/add-listing/scripts/build-listing-sql.mjs, so every JSON
-- block is valid and es/fr are index-aligned with English. Safe to run twice.
-- After running: npm run revalidate -- ${ids.join(" ")}

BEGIN;

${[...contactBlocks, ...blocks].join("\n\n")}

COMMIT;
`;
writeFileSync(outPath, sql);
console.log(`written ${outPath}: ${sql.length} chars, ${ids.length} listing(s) [${ids.join(", ")}], ${contactBlocks.length} new contact(s)`);
