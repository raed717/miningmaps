# Writing a listing

## Section types

The renderer is `apps/web/src/app/projects/[id]/project-view.tsx`; the types are in `apps/web/src/lib/projectData.ts`.

| type | fields | use for |
|---|---|---|
| `paragraph` | `heading`, `content` (string), optional `image`, `imageCaption`, `links[]` | overview, access, terms, sources |
| `bullet_list` | `heading` (required), `content` (string[]), optional `links[]` | history, testing, permits, markets |
| `SimpleImage` | `heading`, `image`, `imageCaption` | a claim map or one key figure |
| `ImageGallery` | `heading`, `galleryType` (`grid` / `masonry` / `mosaic` / `carousel`), `images[]` `{src, alt, caption}` | site photos |
| `table` | `heading`, `headers[]`, `rows[][]` (same width as the headers), `caption` | claim details, tenure lists, resource estimates |
| `DocumentRequest` | `heading`, `title` (the document's name), `content` | NDA packages and confidential reports: an "On request" card that emails Chris |
| `PdfDocuments` | `heading`, `documents[]` `{fileUrl, fileName, description}` | public reports we host |
| `kuulaFrame` | `kuulaFrame` `{src, width, height}` | 360° tours |

`links[]` items are `{url, textPreview, description}`. Use them for official records (BLM MLRS, the BC MTO and MINFILE), never for a seller's site.

Sections fade in on scroll, so a full-page screenshot taken without scrolling looks empty. That's normal.

## A good order

Adapt this order to what you actually have. Drop a section rather than pad it.

1. **Executive Overview** (paragraph): what it is, where, size, why a buyer cares, status. 4 to 6 sentences.
2. **Claim Map** (SimpleImage) or **Site Photos** (ImageGallery).
3. **Claim / Tenure / Property Details** (table): numbers, area, legal description, coordinates, dates, status, next fee or good-to date.
4. **History** (bullet_list).
5. **Geology, Gold & Testing**, or **Resource Estimates** (bullet_list or table).
6. **Location, Access, Land Status & Permitting** (paragraph or bullet_list).
7. **Confidential Information** (DocumentRequest), when the seller holds material behind an NDA.
8. **Acquisition Terms** (paragraph): price with currency, what's included, any joint-venture option. End with "contact chris@miningpropertymaps.com."
9. **Sources & Records** (paragraph with `links`): official records you checked, and "history and testing provided by the owner".

## Quick facts

8 to 14 label/value pairs:

- Property, Claim(s) / Titles, Area, Location, Legal Description or Mining Division, Land, Commodity, Tested Grade or Resource, Historic Workings, Status, Price.
- Keep values short; they render in a narrow card.

## Tags

- 4 to 7 tags: type of deposit, land type, region or county, landmark river or district, and "For Sale".
- Never include commodity names ("Gold", "Au", "Copper"): commodities show as tiles from the `commodities` column.
- A mineral with no commodity key (bentonite, zeolite, garnet, jade) does go in tags, for example "Calcium Bentonite".

## Title and summary

- **Title:** "<Name> <What> - <Place>, <Region>". For example:
  - "Two Bit Ten Gold Placer Claim - Two Bit Gulch, Lake County, Colorado"
  - "Zeolite Resource Project - Similkameen Mining Division, Southern British Columbia"
- **Summary:** 2 or 3 sentences for the card and the meta description. End with the price.

## Voice and honesty

- **Write in plain, factual English** in your own words. Rewrite the seller's copy: it's often salesy and sometimes copyrighted.
- **Attribute what you can't verify:**
  - "The owner's testing returned 0.35–0.92 g/yd³";
  - "seller's 2010 estimate";
  - "seller's figures".
  - Add a sentence that the grades "have not been independently verified".
- **Historical resources** (NI 43-101 / JORC figures that are no longer current): give them a caption like "Historical resource from a 2018 NI 43-101 report, as reported by the seller. A qualified person has not done sufficient work to classify it as a current resource, and it should not be relied upon as such." Seller estimates that never were NI 43-101 or JORC: say so ("not NI 43-101 or JORC resources").
- **Dates:** absolute, never "last year".
- **The seller is invisible.**
  - Avoid "the broker"; say "the owner" only when needed.
  - Don't name the seller, their company, their site, their phone or their "call me" or "sign my NDA" process.
  - The NDA becomes our DocumentRequest card.
