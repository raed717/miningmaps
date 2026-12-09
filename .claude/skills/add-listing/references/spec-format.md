# Spec format for build-listing-sql.mjs

One JSON file can hold one or several listings. Fields not marked optional are required.

```json
{
  "header": [
    "049: new listing co-002, the Example placer claim, Lake County, Colorado (Chris, 2026-12-09).",
    "",
    "BLM MLRS checked 2026-12-09: CO1234567 active, next fee due 2027-09-01.",
    "Owner: Jane Doe (private), 5% commission. Images: Cloudinary MiningMaps/projects/Colorado."
  ],
  "date": "2026-12-09",
  "forbidden": ["Jane", "Doe", "Doe Mining", "doemining.com", "555-0142"],

  "new_contacts": [
    {
      "name": "Jane Doe", "company": "Doe Mining LLC", "role": "owner",
      "email": "jane@doemining.com", "phone": "555-555-0142", "whatsapp": null, "website": null,
      "country": "USA", "commission_percent": 5, "commission_terms": "5%; asking $20,000 USD",
      "referred_by": null, "source": "Chris, WhatsApp 2026-12-09",
      "notes": "Example placer claim (co-002). No email yet."
    }
  ],

  "listings": [
    {
      "id": "co-002",
      "category": "mineral_property",
      "commodities": ["gold"],
      "image": "https://res.cloudinary.com/dfytfu2jq/image/upload/v1796658674/abc_x1y2z3.jpg",
      "lat": 39.1, "lon": -106.3,
      "private_contact": "Owner: Jane Doe, Doe Mining LLC (jane@doemining.com, 555-555-0142), 5% commission (Chris, 2026-12-09). Price $20,000 USD. Keep her name and contact details off the public listing.",
      "contact_links": [
        { "contact": { "email": "jane@doemining.com" }, "commission_percent": 5,
          "source_url": "https://mlrs.blm.gov/s/blm-case/…", "notes": "Owner. 5%. Price $20,000 USD." }
      ],

      "en": {
        "title": "Example Gold Placer Claim - Example Gulch, Lake County, Colorado",
        "region": "Colorado, USA",
        "summary": "Two or three sentences: what, where, why it's interesting, status. Price: $20,000 USD.",
        "tags": ["Placer Gold", "BLM Claim", "Colorado", "For Sale"],
        "quick_facts": [["Property", "Example Placer Claim"], ["Price", "$20,000 USD"]],
        "sections": [
          { "type": "paragraph", "heading": "Executive Overview", "content": "…" }
        ]
      },
      "es": { "title": "…", "region": "Colorado, EE. UU.", "summary": "…", "tags": ["…"], "quick_facts": [["…", "…"]], "sections": [ { "heading": "Resumen ejecutivo", "content": "…" } ] },
      "fr": { "title": "…", "region": "Colorado, États-Unis", "summary": "…", "tags": ["…"], "quick_facts": [["…", "…"]], "sections": [ { "heading": "Résumé", "content": "…" } ] }
    }
  ]
}
```

## Notes

- **`header`**: the migration's comment block. Include:
  - what this is and who asked for it, with the date;
  - what you verified and where;
  - where the images are;
  - how the seller is kept private;
  - anything approximate.

  The generator adds the "Safe to run twice" and revalidate lines.
- **`forbidden`**:
  - Use short, distinctive fragments: a first name alone catches "Pete's".
  - Avoid terms that are ordinary words in the listing. If the seller's surname is also the property name (for example "Jenkins Creek"), leave it out and check that case by eye.
  - The script also rejects any email other than chris@miningpropertymaps.com and anything shaped like a North American phone number. These checks cover all three languages and the image URLs.
- **`new_contacts`**: only for people not already in `private.listing_contacts`. The insert is skipped if the email (or name, when there's no email) already exists. Contacts are inserted before the projects so the links can find them.
- **`contact_links`**: connects the listing to a contact, matched by `email` (preferred) or exact `name`.
  - `commission_percent` can be null to use the contact's default.
  - `source_url` is the seller's own page or the official record.
- **`allow_external_images`** (optional, per listing): a string giving the reason. It lets images from outside our Cloudinary through with a warning. Use it only when the user explicitly wants that.
- **Optional fields**: `is_for_sale` (default true), `date` (defaults to the spec's `date`), `author`, `contact_email`.

## Translations (es, fr)

The site lays each translation over the English by position: `sections[2].rows[1][0]` in Spanish replaces the same cell in English. Missing or empty values fall back to English, so a misaligned list silently pairs the wrong text with the wrong row. That's why the generator insists on equal lengths everywhere.

- **What to include:** only the text fields — `heading`, `content`, `caption`, `imageCaption`, `headers`, `rows`, `title` (on DocumentRequest), `images[].alt` / `caption`, `links[].textPreview` / `description`, `documents[].fileName` / `description`.
- **What to leave out:** `type`, `image`, `src`, `url`, `galleryType`, `fileUrl` and `kuulaFrame`. They're stripped anyway, and the English values are used.
- **`tags`** replace the English list. Keep the same count and order; the site keeps the English tags for filtering.
- **Number formats:** "0,35" and "5.500 CAD" in Spanish; "0,35" and "5 500 $ CA" in French; "EE. UU." / "États-Unis" for the region.
