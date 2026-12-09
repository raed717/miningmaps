import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { authorize, readJson } from "@/lib/rolesServer";
import { ROLES } from "@/lib/clientSpace";

const schema = z.object({ role: z.enum(ROLES) });

/** Set an account's role. An admin can't change their own role (so there is always one admin left). */
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const caller = await authorize(request, ["admin"]);
  if (caller instanceof NextResponse) return caller;
  const { sql, user } = caller;

  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  if (id === user.id) return NextResponse.json({ error: "You can't change your own role." }, { status: 400 });
  const body = await readJson(request);
  if (body instanceof NextResponse) return body;
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid role" }, { status: 400 });

  const rows = await sql`
    INSERT INTO user_roles (user_id, role, granted_by)
    SELECT id, ${parsed.data.role}, ${user.id} FROM neon_auth."user" WHERE id = ${id}
    ON CONFLICT (user_id) DO UPDATE SET role = EXCLUDED.role, granted_by = EXCLUDED.granted_by, granted_at = now()
    RETURNING role`;
  if (!rows.length) return NextResponse.json({ error: "Account not found" }, { status: 404 });
  return NextResponse.json({ success: true, role: parsed.data.role });
}
