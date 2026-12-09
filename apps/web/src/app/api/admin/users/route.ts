import { NextRequest, NextResponse } from "next/server";
import { authorize } from "@/lib/rolesServer";

/** Accounts with their role, newest first. ?q= filters on name or email. */
export async function GET(request: NextRequest) {
  const caller = await authorize(request, ["admin"]);
  if (caller instanceof NextResponse) return caller;
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 100);
  const like = `%${q.replace(/[\\%_]/g, (c) => "\\" + c)}%`;

  const users = await caller.sql`
    SELECT u.id, u.name, u.email, u."createdAt" AS "createdAt", COALESCE(r.role, 'client') AS role,
           p.region,
           (SELECT count(*)::int FROM project_submissions s WHERE s.provider_id = u.id) AS submissions
    FROM neon_auth."user" u
    LEFT JOIN user_roles r ON r.user_id = u.id
    LEFT JOIN user_profiles p ON p.user_id = u.id
    WHERE ${q} = '' OR u.email ILIKE ${like} OR u.name ILIKE ${like}
    ORDER BY (COALESCE(r.role, 'client') = 'client'), u."createdAt" DESC
    LIMIT 200`;
  return NextResponse.json({ users });
}
