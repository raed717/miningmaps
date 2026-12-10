import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { authorize, readJson } from "@/lib/rolesServer";
import { MAX_PHOTOS, PROJECT_ID_PATTERN, findContactDetails } from "@/lib/clientSpace";
import { buildListing, type SubmissionRow } from "@/lib/submissionToProject";
import { CLOUDINARY_BASE } from "@/lib/cloudinary";
import { PublishPhotosError, publishPhotos } from "@/lib/publishPhotos";
import { revalidateProjectPages } from "@/lib/revalidateProjects";
import { getStorage, signDownload } from "@/lib/storage";

// Publishing copies up to 10 photos to Cloudinary first.
export const maxDuration = 60;

const publicField = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(max)
    .refine((v) => !findContactDetails(v), `${label} contains contact details or a link`);

const schema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("approve"),
    projectId: z.string().trim().toLowerCase().regex(PROJECT_ID_PATTERN, "Project id must look like bc-244"),
    title: publicField("Title", 200),
    summary: publicField("Summary", 600),
    // The uploaded photos to publish; the first one is the card image.
    photoIds: z.array(z.uuid()).max(MAX_PHOTOS).default([]),
    // Card image for a submission without uploaded photos.
    image: z
      .string()
      .trim()
      .refine((v) => !v || v.startsWith(CLOUDINARY_BASE), "The image must be on our Cloudinary (res.cloudinary.com/dfytfu2jq)")
      .optional(),
    note: z.string().trim().max(2000).optional(),
  }),
  z.object({ action: z.literal("reject"), note: z.string().trim().min(1, "Say why, for the provider").max(2000) }),
]);

/** The submission's uploaded files, with links that work for an hour. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const caller = await authorize(request, ["admin"]);
  if (caller instanceof NextResponse) return caller;
  const { id } = await params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  const storage = getStorage();
  if (!storage) return NextResponse.json({ error: "File storage isn't set up." }, { status: 503 });

  const rows = (await caller.sql`
    SELECT id, kind, object_key, file_name, content_type, size_bytes FROM submission_files
    WHERE submission_id = ${id} ORDER BY kind DESC, position`) as {
    id: string;
    kind: "photo" | "document";
    object_key: string;
    file_name: string;
    content_type: string;
    size_bytes: number;
  }[];
  const files = await Promise.all(
    rows.map(async (f) => ({
      id: f.id,
      kind: f.kind,
      name: f.file_name,
      size: f.size_bytes,
      url: await signDownload(
        storage,
        f.object_key,
        f.kind === "photo" ? {} : { fileName: f.file_name, inline: f.content_type === "application/pdf" }
      ),
    }))
  );
  return NextResponse.json({ files }, { headers: { "Cache-Control": "no-store" } });
}

/**
 * Reject a pending submission, or approve it: the listing is published (for sale, English, with the
 * admin's title and summary, and the chosen photos copied to Cloudinary) and the submission records the new project id.
 */
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const caller = await authorize(request, ["admin"]);
  if (caller instanceof NextResponse) return caller;
  const { sql, user } = caller;

  const { id } = await params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  const body = await readJson(request);
  if (body instanceof NextResponse) return body;
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid request" }, { status: 400 });
  }
  const input = parsed.data;

  if (input.action === "reject") {
    const rows = await sql`
      UPDATE project_submissions
      SET status = 'rejected', reviewed_at = now(), reviewed_by = ${user.id}, review_note = ${input.note},
          updated_at = now()
      WHERE id = ${id} AND status = 'pending'
      RETURNING id`;
    if (!rows.length) return NextResponse.json({ error: "This submission is not pending any more." }, { status: 409 });
    return NextResponse.json({ success: true, status: "rejected" });
  }

  const found = (await sql`
    SELECT s.*, u.name AS provider_name, u.email AS provider_email
    FROM project_submissions s JOIN neon_auth."user" u ON u.id = s.provider_id
    WHERE s.id = ${id}`) as (SubmissionRow & { status: string })[];
  const submission = found[0];
  if (!submission) return NextResponse.json({ error: "Submission not found" }, { status: 404 });
  if (submission.status !== "pending") {
    return NextResponse.json({ error: "This submission is not pending any more." }, { status: 409 });
  }
  const taken = await sql`SELECT 1 FROM projects WHERE id = ${input.projectId}`;
  if (taken.length) return NextResponse.json({ error: `${input.projectId} is already used` }, { status: 409 });

  // A listing without a card image shows a broken image on its page and cards.
  const photoIds = Array.from(new Set(input.photoIds));
  if (!photoIds.length && !input.image) return NextResponse.json({ error: "A card image is required" }, { status: 400 });
  let photos: string[];
  try {
    photos = photoIds.length ? await publishPhotos(sql, id, photoIds) : [input.image!];
  } catch (error) {
    if (!(error instanceof PublishPhotosError)) throw error;
    return NextResponse.json({ error: error.message }, { status: 502 });
  }

  const listing = buildListing(submission, {
    title: input.title,
    summary: input.summary,
    photos,
    approvedBy: user.email ?? user.id,
  });

  // One statement: publish the listing and close the submission, or do neither.
  const rows = (await sql`
    WITH p AS (
      INSERT INTO projects
        (id, type, category, title, summary, region, image, latitude, longitude, is_for_sale, date, author,
         contact_email, tags, sub_project_ids, quick_facts, sections, translations, commodities, sort_order,
         "privateContact")
      SELECT ${input.projectId}, 'project', ${submission.category}, ${listing.title}, ${listing.summary},
             ${listing.region}, ${photos[0]}, ${submission.latitude}, ${submission.longitude}, true,
             to_char(now(), 'YYYY-MM-DD'), 'Adamson Geomatics', 'chris@miningpropertymaps.com',
             ${JSON.stringify(listing.tags)}::jsonb, '[]'::jsonb, ${JSON.stringify(listing.quickFacts)}::jsonb,
             ${JSON.stringify(listing.sections)}::jsonb, '{}'::jsonb, ${submission.commodities}::text[],
             (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM projects), ${listing.privateContact}
      WHERE EXISTS (SELECT 1 FROM project_submissions WHERE id = ${id} AND status = 'pending')
      ON CONFLICT (id) DO NOTHING
      RETURNING id
    ), s AS (
      UPDATE project_submissions
      SET status = 'approved', reviewed_at = now(), reviewed_by = ${user.id}, review_note = ${input.note || null},
          project_id = (SELECT id FROM p), updated_at = now()
      WHERE id = ${id} AND status = 'pending' AND EXISTS (SELECT 1 FROM p)
      RETURNING id
    )
    SELECT (SELECT id FROM p) AS "projectId", (SELECT count(*) FROM s)::int AS updated`) as {
    projectId: string | null;
    updated: number;
  }[];

  if (!rows[0]?.projectId || !rows[0].updated) {
    return NextResponse.json({ error: "Could not publish: the id was taken or the submission changed." }, { status: 409 });
  }

  revalidateProjectPages([input.projectId]);
  return NextResponse.json({ success: true, status: "approved", projectId: input.projectId });
}
