// Server-only: copies a file to our Cloudinary account (signed upload API, no SDK needed).
import { createHash } from "node:crypto";
import { CLOUDINARY_BASE, CLOUD_NAME } from "@/lib/cloudinary";

export function cloudinaryConfigured() {
  return !!(process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
}

/**
 * Cloudinary downloads `sourceUrl` itself. Uploading the same `publicId` again replaces the image, so a
 * retry never leaves duplicates. Returns the public https URL.
 */
export async function copyToCloudinary(sourceUrl: string, publicId: string): Promise<string> {
  const params: Record<string, string> = {
    asset_folder: "MiningMaps/provider-listings",
    public_id: publicId,
    timestamp: String(Math.floor(Date.now() / 1000)),
  };
  const toSign = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  const signature = createHash("sha1").update(toSign + process.env.CLOUDINARY_API_SECRET).digest("hex");

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: new URLSearchParams({ ...params, file: sourceUrl, api_key: process.env.CLOUDINARY_API_KEY!, signature }),
    cache: "no-store",
  });
  const json = (await res.json().catch(() => ({}))) as { secure_url?: string; error?: { message?: string } };
  if (!res.ok || !json.secure_url?.startsWith(CLOUDINARY_BASE)) {
    // The message can repeat the signed source link, so it is logged without it.
    throw new Error(`Cloudinary ${res.status}: ${(json.error?.message ?? "no image URL").replace(/https?:\/\/\S+/g, "<url>")}`);
  }
  return json.secure_url;
}
