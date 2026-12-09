// Server-only helpers for the client space: who is calling and what role they have.
// The role always comes from the database (user_roles, migration 050), never from the client.
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import { getRequestUser, type AuthUser } from "@/lib/authServer";
import type { Role } from "@/lib/clientSpace";

export type Sql = NeonQueryFunction<false, false>;

export function getSql(): Sql | null {
  const url = process.env.DATABASE_URL;
  return url ? neon(url) : null;
}

/** An account without a user_roles row is a client. Also 'client' before migration 050 runs. */
export async function getRole(sql: Sql, userId: string): Promise<Role> {
  try {
    const rows = (await sql`SELECT role FROM user_roles WHERE user_id = ${userId}`) as { role: Role }[];
    return rows[0]?.role ?? "client";
  } catch (error) {
    if ((error as { code?: string }).code === "42P01") return "client"; // table missing
    throw error;
  }
}

export type Caller = { user: AuthUser; role: Role; sql: Sql };

/**
 * Verifies the bearer token and loads the caller's role. Returns the caller, or the error response
 * to send back (401 signed out, 403 wrong role, 500 no database).
 */
export async function authorize(request: Request, allowed?: readonly Role[]): Promise<Caller | NextResponse> {
  const user = await getRequestUser(request);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const sql = getSql();
  if (!sql) return NextResponse.json({ error: "Database not configured" }, { status: 500 });
  const role = await getRole(sql, user.id);
  if (allowed && !allowed.includes(role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return { user, role, sql };
}

export async function readJson(request: Request): Promise<unknown | NextResponse> {
  try {
    return await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
}

/** Best-effort email to the site's inbox (same Resend settings as /api/contact). Never throws. */
export async function notifyAdmins(subject: string, lines: string[]) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL;
  if (!apiKey || !from || !to) return;
  try {
    const { Resend } = await import("resend");
    await new Resend(apiKey).emails.send({ from, to, subject, text: lines.join("\n") });
  } catch (error) {
    console.error("notifyAdmins failed:", error);
  }
}
