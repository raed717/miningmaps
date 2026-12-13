# BC claims: checking titles on MTO and making claim maps

Use this for any British Columbia mineral or placer claim. Learned on bc-022 (Quesnel River placers, 2026-12-13).

## 1. Check every title number on Mineral Titles Online (MTO)

- **Title detail page:** `https://www.mtonline.gov.bc.ca/mtov/tenureDetailExecute.action?tenureNumberIDParam=<number>`.
  - Plain `curl -L -A "Mozilla/5.0"` works. Strip the tags and read: Title Type, Good To Date, Issue Date, **Termination Type / Termination Date**, Claim Name, Area In Hectares, Owners, and the Title Events.
  - **A number the seller gives can be dead.** 1128158 in Chris's email had Termination Type `CANC` ("S33 Reduction Order", Feb 2026): it had been split off claim 591170 and the ground went back to 591170's owner. Never list a terminated title; tell the user what MTO shows.
  - Check that the registered owner is the person selling. If not, ask.
  - Owners named on MTO who aren't our seller (neighbours, legacy claim holders) are third parties: put their names in `forbidden` and never on the page.
- **Map:** `https://www.mtonline.gov.bc.ca/mtov/showTenureExecute.action?tenureNumberIDParam=<number>`. It opens on the title, outlined in yellow, with neighbouring titles and their numbers.
- **DataBC WFS** (`https://openmaps.gov.bc.ca/geo/pub/wfs`) gives the same register as GeoJSON with geometry, but it often times out: retry with a pause, and fall back to MTO.
  - Titles: `pub:WHSE_MINERAL_TENURE.MTA_ACQUIRED_TENURE_SVW`, field `TENURE_NUMBER_ID`, geometry `GEOMETRY`. It only holds current titles, so a number missing from it may be terminated: check MTO.
  - Mining division: `pub:WHSE_MINERAL_TENURE.MTA_MINING_DIVISION_SVW`, name in `DESCRIPTION`, geometry `GEOMETRY`.
  - MINFILE occurrences: `pub:WHSE_MINERAL_TENURE.MINFIL_MINERAL_FILE`, geometry **`SHAPE`** (not GEOMETRY), fields `MINFILE_NUMBER`, `MINFILE_NAME1`, `STATUS_DESCRIPTION`, `COMMODITY_DESCRIPTION1..`. Use `BBOX(SHAPE, …, 'EPSG:4326')`.
  - MINFILE record links: `https://minfile.gov.bc.ca/summary.aspx?minfilno=093A++121` (spaces in the number become `++`).

## 2. Look for older (legacy) claims inside a cell claim

On the MTO map, **darker purple polygons that don't follow the cell grid are legacy placer or mineral claims** (staked before cell titles, e.g. 2001). They have priority: a newer cell title does not include the ground they cover.

1. Click the map's **(i) identify** tool, then click inside the yellow cell. The Identify panel lists "Title (current)": if a second number shows besides our title, that's an overlapping title. ("Placer Claim Areas" / "Placer Claim and Lease Areas" numbers are reference polygons, not titles: MTO's title search doesn't know them.)
2. Open each overlapping title's detail page (owner, good-to).
3. Measure the overlap: fetch both outlines from the WFS in `srsName=EPSG:3005` (BC Albers, metres) and intersect them with shapely (`cell.intersection(legacy).area / 1e4` = hectares).
4. Disclose it on the listing: "about X ha of the cell lies under older legacy claims of other owners and is not included", in the details table and the claim's notes, and shade it on a map image (step 4).

## 3. Screenshots from the MTO map

1. Open the map URL in Chrome and wait about 15 s (it loads blank first).
2. Click **−** (top-left, about x 16, y 107) once, so the neighbours show, and wait about 10 s.
3. Close the Identify panel if open, move the mouse onto the right-hand text panel, and screenshot with `save_to_disk`.
4. Crop to the map: at a 1536 × 639 screenshot, `(36, 98, 1235, 600)` removes the toolbars, the side panel and the scale line.
5. Label the claim number next to the yellow cell, add a dark strip under the image: "Map: BC Mineral Titles Online (MTO), <date>. Claim <n> in yellow; darker purple shapes are older legacy placer claims."

## 4. Satellite views from Google Earth (no seller photos)

1. Write a KML of the claim outlines from the registry geometry (yellow line `ff00d7ff`, width 4, fill `3300d7ff`).
2. Open `https://earth.google.com/web/@<lat>,<lon>,700a,3000d,35y,0h,0t,0r` in Chrome.
3. Load the KML without a file picker: run this in the page, then **File → Open local KML file**. Earth calls `showOpenFilePicker`, which now returns our file.

   ```js
   window.__kmlFile = () => new File([`<kml text>`], "claims.kml", { type: "application/vnd.google-earth.kml+xml" });
   window.showOpenFilePicker = async () => { const f = window.__kmlFile(); return [{ kind: "file", name: f.name, getFile: async () => f }]; };
   ```

   (Dropping a file on the globe does nothing.)
4. Close the banner and tip, collapse the side panel (arrow at its right edge), and zoom with the mouse wheel on the claim. Double-clicking a claim in Map contents flies to it. Hover over the toolbar before each screenshot so the cursor isn't on the map.
5. Take a close-up per claim (card image), a wider view with landmarks, and one overview if there are several claims.
6. Crop off the top bar and the bottom controls (at 1568 × 653: `(20, 96, 1568, 565)`, or an 834-wide 16:9 window around the claim), label the claim numbers, and add the strip "Imagery: Google Earth | Claim outlines: BC Mineral Titles registry".
7. To shade part of a claim (legacy overlap), fit an affine transform from the cell's four corners (lon/lat) to the yellow outline's corner pixels, which you can find by thresholding yellow pixels; see [scripts/examples/shade_legacy_overlap.py](../scripts/examples/shade_legacy_overlap.py) for a worked example. With a top-down view (`0t`) the fit residual is about 1 px.
8. Closing the Earth tab asks "Leave site?" because of the local KML: tell the user to close it.

## 5. Several claims of one owner

List them as **one project** when the user asks: one row, a table with one column per claim, a gallery and a notes list per claim, and the price per claim plus the total. Put the pin at the midpoint between the claims' centres.
