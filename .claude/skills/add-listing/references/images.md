# Images (Cloudinary)

- **Account:** `dfytfu2jq`.
- **Delivery URL:** `https://res.cloudinary.com/dfytfu2jq/image/upload/v<version>/<public_id>.<ext>`.
- **Folders:** listing images go in the console folder **MiningMaps/projects** (folder URL id `cfc0163fb5092d2fd87a51ebefea9cf4da`), or a regional subfolder such as **Colorado** (`d12899bd21895bfa7816cfec124fde78f8`).
- **Console URL:** `https://console.cloudinary.com/app/c-b8d3ee529670b4494838e979ac411b/assets/media_library/folders/<folder id>?view_mode=grid`.

## Images the user already uploaded

The user often gives a console folder link. To build the delivery URLs:

1. Open the folder in Chrome (the claude-in-chrome tools).
2. Read the thumbnails with `javascript_tool`.
3. Each thumbnail `src` contains the public id, sometimes base64url-encoded in one path segment. Decode it to get `<public_id>` and the `v<version>`.
4. Chrome's JS output is cut at about 1,000 characters. Store results in `window.__m` and read them in slices.
5. Load one delivery URL to confirm it resolves (HTTP 200, `image/*`) before using it.

For a claim map, pick the image that shows the claim outline. For the card image (`image`), pick the most telling site photo.

## Copying images from a seller's or broker's page

Images on a seller's page can't be hotlinked: the URL would lead buyers to the seller. Copy them instead:

1. **Collect the image URLs** from the seller's page.
   - Use the largest size that exists. WordPress originals sometimes 404 while the `-1024x768` style sizes work.
   - Check each with a HEAD request.
2. **Download** them into a new folder in the scratchpad.
   - Rename them neutrally, after the property and region (`Montana_Calcium_Bentonite_Mine_1.jpg`), never after the seller.
   - Cloudinary keeps the file name in the public id.
3. **Serve that folder over local HTTP with CORS** on port 8799; port 8765 belongs to another app. For example, a tiny Node `http` server that adds `Access-Control-Allow-Origin: *`. Playwright can't open `file://`, and the console page needs to `fetch` the files.
4. **Drop them on the console**, using the folder page in Chrome:
   1. `fetch` each file and build `File` objects.
   2. Put them in a `DataTransfer`.
   3. Take `target = document.elementFromPoint(900, 450)` and dispatch `dragenter` and then `dragover` on it.
   4. Wait about 400 ms.
   5. Dispatch `dragover` and `drop` on the new `document.elementFromPoint(900, 450)`, since the drop zone appears on drag-over.

   Dispatching on `<main>` does nothing.
5. **Read back the new public ids and versions** (Cloudinary appends a suffix such as `_m8d2ms`), check each URL loads, and stop the local server.

If uploading fails, ask the user to drag the renamed files from the scratchpad folder into Cloudinary, and give them the full path.
