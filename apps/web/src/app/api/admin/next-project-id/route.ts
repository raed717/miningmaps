import { NextRequest, NextResponse } from "next/server";
import { authorize } from "@/lib/rolesServer";

/** Next free project id for a region prefix: ?prefix=bc -> { id: "bc-244" }. */
export async function GET(request: NextRequest) {
  const caller = await authorize(request, ["admin"]);
  if (caller instanceof NextResponse) return caller;
  const prefix = (request.nextUrl.searchParams.get("prefix") ?? "").trim().toLowerCase();
  if (!/^[a-z]{2,5}$/.test(prefix)) return NextResponse.json({ error: "Prefix must be 2-5 letters" }, { status: 400 });

  // [0-9], not \d: a backslash inside the sql`` template is eaten by JavaScript.
  const rows = (await caller.sql`
    SELECT COALESCE(MAX(substring(id FROM '^[a-z]+-([0-9]+)$')::int), 0) + 1 AS next
    FROM projects WHERE id ~ ${"^" + prefix + "-[0-9]+$"}`) as { next: number }[];
  const next = rows[0]?.next ?? 1;
  return NextResponse.json({ id: `${prefix}-${String(next).padStart(3, "0")}` });
}
