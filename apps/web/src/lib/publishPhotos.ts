// Server-only: copies the photos an admin chose from the private bucket to Cloudinary.
import type { Sql } from "@/lib/rolesServer";
import { cloudinaryConfigured, copyToCloudinary } from "@/lib/cloudinaryUpload";
import { getStorage, signDownload } from "@/lib/storage";

/** A problem the admin can act on; the message is shown on /admin. */
export class PublishPhotosError extends Error {}

/**
 * Public URLs for `photoIds`, in the same order. Each URL is saved as soon as it exists, so when publishing
 * fails halfway, trying again only copies what is missing.
 */
export async function publishPhotos(sql: Sql, submissionId: string, photoIds: string[]): Promise<string[]> {
  const rows = (await sql`
    SELECT id, object_key, cloudinary_url FROM submission_files
    WHERE submission_id = ${submissionId} AND kind = 'photo' AND id = ANY(${photoIds}::uuid[])`) as {
    id: string;
    object_key: string;
    cloudinary_url: string | null;
  }[];
  const byId = new Map(rows.map((r) => [r.id, r]));
  if (photoIds.some((id) => !byId.has(id))) {
    throw new PublishPhotosError("A chosen photo isn't part of this submission. Reload the page.");
  }

  const missing = rows.filter((r) => !r.cloudinary_url);
  if (missing.length) {
    const storage = getStorage();
    if (!storage || !cloudinaryConfigured()) {
      throw new PublishPhotosError("Photo publishing isn't set up (storage or Cloudinary keys are missing). Nothing was published.");
    }
    const results = await Promise.allSettled(
      missing.map(async (row) => {
        const source = await signDownload(storage, row.object_key, { expiresIn: 600 });
        // The public name is a random id: the provider's file name could identify them.
        row.cloudinary_url = await copyToCloudinary(source, `listing-${row.id}`);
        await sql`UPDATE submission_files SET cloudinary_url = ${row.cloudinary_url} WHERE id = ${row.id}`;
      })
    );
    const failed = results.filter((r) => r.status === "rejected");
    if (failed.length) {
      for (const f of failed) console.error("publishPhotos:", f.reason);
      throw new PublishPhotosError(
        `${failed.length} of ${missing.length} photos couldn't be copied to Cloudinary. Nothing was published; please try again.`
      );
    }
  }
  return photoIds.map((id) => byId.get(id)!.cloudinary_url!);
}
