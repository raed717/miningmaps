import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { authorize, readJson } from "@/lib/rolesServer";

const schema = z.object({
  action: z.enum(["approve", "reject"]),
  note: z.string().trim().max(2000).optional(),
});

/** Approve (the account becomes a provider) or reject a pending application. */
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const caller = await authorize(request, ["admin"]);
  if (caller instanceof NextResponse) return caller;
  const { sql, user } = caller;

  const { id } = await params;
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  const body = await readJson(request);
  if (body instanceof NextResponse) return body;
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  const { action, note } = parsed.data;
  const status = action === "approve" ? "approved" : "rejected";

  // One statement: close the application and, on approval, grant the provider role (an admin stays admin).
  const rows = (await sql`
    WITH r AS (
      UPDATE provider_requests
      SET status = ${status}, reviewed_at = now(), reviewed_by = ${user.id}, review_note = ${note || null}
      WHERE id = ${id} AND status = 'pending'
      RETURNING user_id
    ), g AS (
      INSERT INTO user_roles (user_id, role, granted_by)
      SELECT user_id, 'provider', ${user.id} FROM r WHERE ${action === "approve"}
      ON CONFLICT (user_id) DO UPDATE
        SET role = CASE WHEN user_roles.role = 'admin' THEN 'admin' ELSE 'provider' END,
            granted_by = EXCLUDED.granted_by, granted_at = now()
      RETURNING user_id
    )
    SELECT (SELECT count(*) FROM r)::int AS updated`) as { updated: number }[];

  if (!rows[0]?.updated) {
    return NextResponse.json({ error: "This application is not pending any more." }, { status: 409 });
  }
  return NextResponse.json({ success: true, status });
}
