import { NextRequest, NextResponse } from "next/server";
import { authorize } from "@/lib/rolesServer";

/** The caller's role and their latest provider application (client space, migration 050). */
export async function GET(request: NextRequest) {
  const caller = await authorize(request);
  if (caller instanceof NextResponse) return caller;
  const { sql, user, role } = caller;

  let providerRequest = null;
  try {
    const rows = await sql`
      SELECT id, status, created_at AS "createdAt", reviewed_at AS "reviewedAt", review_note AS "reviewNote"
      FROM provider_requests WHERE user_id = ${user.id}
      ORDER BY created_at DESC LIMIT 1`;
    providerRequest = (rows as unknown[])[0] ?? null;
  } catch (error) {
    if ((error as { code?: string }).code !== "42P01") throw error; // before migration 050
  }

  return NextResponse.json({ role, providerRequest });
}
