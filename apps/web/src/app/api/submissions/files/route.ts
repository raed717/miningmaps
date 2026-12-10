import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { authorize, readJson } from "@/lib/rolesServer";
import { DOCUMENT_TYPES, fileExtensionOf, fileProblem, uploadRequestSchema } from "@/lib/clientSpace";
import { deleteObjects, getStorage, signUpload } from "@/lib/storage";

/** Files a provider can have waiting in unsent forms (a full form is 15). */
const MAX_DRAFT_FILES = 40;

/**
 * Step 1 of an upload: checks the file and returns a signed link the browser PUTs it to.
 * Step 2 is PATCH /api/submissions/files/[id], once the upload is done.
 */
export async function POST(request: NextRequest) {
  const caller = await authorize(request, ["provider", "admin"]);
  if (caller instanceof NextResponse) return caller;
  const { sql, user } = caller;

  const storage = getStorage();
  if (!storage) {
    return NextResponse.json(
      { error: "Uploads aren't available right now. Paste a link to your files instead." },
      { status: 503 }
    );
  }

  const body = await readJson(request);
  if (body instanceof NextResponse) return body;
  const parsed = uploadRequestSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid file" }, { status: 400 });
  const { kind, name, size } = parsed.data;
  const problem = fileProblem(kind, name, size);
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });

  // Forms that were never sent: drop their files after 3 days.
  const stale = (await sql`
    DELETE FROM submission_files
    WHERE owner_id = ${user.id} AND submission_id IS NULL AND created_at < now() - interval '3 days'
    RETURNING object_key`) as { object_key: string }[];
  await deleteObjects(storage, stale.map((r) => r.object_key));

  const extension = kind === "photo" ? "jpg" : fileExtensionOf(name);
  const contentType = kind === "photo" ? "image/jpeg" : DOCUMENT_TYPES[extension];
  const key = `${user.id}/${randomUUID()}.${extension}`;
  const rows = (await sql`
    INSERT INTO submission_files (owner_id, kind, object_key, file_name, content_type, size_bytes)
    SELECT ${user.id}::uuid, ${kind}::text, ${key}::text, ${name}::text, ${contentType}::text, ${size}::int
    WHERE (SELECT count(*) FROM submission_files WHERE owner_id = ${user.id} AND submission_id IS NULL) < ${MAX_DRAFT_FILES}
    RETURNING id`) as { id: string }[];
  if (!rows.length) {
    return NextResponse.json({ error: "Too many files waiting. Submit or remove some first." }, { status: 429 });
  }

  const uploadUrl = await signUpload(storage, key, contentType, size);
  return NextResponse.json({ id: rows[0].id, uploadUrl, contentType }, { status: 201 });
}
