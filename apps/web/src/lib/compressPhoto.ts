// Browser-only: turns any photo the browser can read into a JPEG under the upload limit.
// Every photo is re-encoded, even small ones: that also drops the hidden data phones save in a photo
// (GPS position, owner, device), which would otherwise end up on the public listing.
import { MAX_PHOTO_BYTES } from "@/lib/clientSpace";

const MAX_SOURCE_BYTES = 60 * 1024 * 1024;
/** Longest side in px and JPEG quality, tried in order until the file is small enough. */
const STEPS: [number, number][] = [
  [3000, 0.88],
  [3000, 0.78],
  [2400, 0.8],
  [2000, 0.75],
  [1600, 0.7],
  [1200, 0.6],
];

export async function compressPhoto(file: File): Promise<Blob> {
  if (file.size > MAX_SOURCE_BYTES) throw new Error("This photo is over 60 MB. Please use a smaller one.");
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file); // also applies the phone's rotation
  } catch {
    throw new Error("Your browser can't read this photo. Save it as JPG or PNG and try again.");
  }
  try {
    for (const [maxSide, quality] of STEPS) {
      const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) break;
      ctx.fillStyle = "#ffffff"; // JPEG has no transparency
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
      canvas.width = canvas.height = 0; // frees the memory right away (phones)
      if (blob && blob.size <= MAX_PHOTO_BYTES) return blob;
    }
  } finally {
    bitmap.close();
  }
  throw new Error("This photo couldn't be made small enough. Please use a smaller one.");
}
