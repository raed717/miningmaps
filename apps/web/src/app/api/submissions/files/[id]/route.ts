import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { authorize, type Sql } from "@/lib/rolesServer";
import { contentMatches } from "@/lib/fileSignature";
import { deleteObjects, getStorage, inspectObject } from "@/lib/storage";

type Context = { params: Promise<{ id: string }> };

const notFound = () => NextResponse.json({ error: "File not found" }, { status: 404 });

/** Deletes the caller's file if it isn't part of a submission yet. Returns its key, or null. */
async function deleteDraft(sql: Sql, id: string, ownerId: string) {
  const rows = (await sql`
    DELETE FROM submission_files WHERE id = ${id} AND owner_id = ${ownerId} AND submission_id IS NULL
    RETURNING object_key`) as { object_key: string }[];
  return rows[0]?.object_key ?? null;
}

async function open(request: NextRequest, { params }: Context) {
  const caller = await authorize(request, ["provider", "admin"]);
  if (caller instanceof NextResponse) return caller;
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) return notFound();
  const storage = getStorage();
  if (!storage) return NextResponse.json({ error: "Uploads aren't available right now." }, { status: 503 });
  return { ...caller, id, storage };
}

/** Step 2 of an upload: the file must be there, have the announced size and really be what its name says. */
export async function PATCH(request: NextRequest, context: Context) {
  const ctx = await open(request, context);
  if (ctx instanceof NextResponse) return ctx;
  const { sql, user, id, storage } = ctx;

  const rows = (await sql`
    SELECT object_key, content_type, size_bytes, status FROM submission_files
    WHERE id = ${id} AND owner_id = ${user.id} AND submission_id IS NULL`) as {
    object_key: string;
    content_type: string;
    size_bytes: number;
    status: string;
  }[];
  const file = rows[0];
  if (!file) return notFound();
  if (file.status === "ready") return NextResponse.json({ success: true });

  const found = await inspectObject(storage, file.object_key);
  if (!found) return NextResponse.json({ error: "The upload didn't finish. Please try again." }, { status: 409 });
  if (found.size !== file.size_bytes || !contentMatches(file.content_type, found.start)) {
    const key = await deleteDraft(sql, id, user.id);
    if (key) await deleteObjects(storage, [key]);
    return NextResponse.json({ error: "This file's content doesn't match its type." }, { status: 400 });
  }
  await sql`UPDATE submission_files SET status = 'ready' WHERE id = ${id}`;
  return NextResponse.json({ success: true });
}

/** The provider removes a file from a form that isn't sent yet. */
export async function DELETE(request: NextRequest, context: Context) {
  const ctx = await open(request, context);
  if (ctx instanceof NextResponse) return ctx;
  const key = await deleteDraft(ctx.sql, ctx.id, ctx.user.id);
  if (!key) return notFound();
  await deleteObjects(ctx.storage, [key]);
  return NextResponse.json({ success: true });
}
