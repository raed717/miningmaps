import { NextRequest, NextResponse } from "next/server";
import { authorize, notifyAdmins, readJson } from "@/lib/rolesServer";
import { formatPrice, submissionSchema } from "@/lib/clientSpace";

const PROVIDERS = ["provider", "admin"] as const;

/** The caller's own property submissions, newest first. */
export async function GET(request: NextRequest) {
  const caller = await authorize(request, PROVIDERS);
  if (caller instanceof NextResponse) return caller;
  const { sql, user } = caller;

  const submissions = await sql`
    SELECT id, status, title, category, commodities, location, country, asking_price AS "askingPrice", currency,
           commission_percent AS "commissionPercent", created_at AS "createdAt", reviewed_at AS "reviewedAt",
           review_note AS "reviewNote", project_id AS "projectId"
    FROM project_submissions WHERE provider_id = ${user.id}
    ORDER BY created_at DESC`;
  return NextResponse.json({ submissions });
}

/** A provider submits a property. It stays pending until an admin approves it on /admin. */
export async function POST(request: NextRequest) {
  const caller = await authorize(request, PROVIDERS);
  if (caller instanceof NextResponse) return caller;
  const { sql, user } = caller;

  const body = await readJson(request);
  if (body instanceof NextResponse) return body;
  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const d = parsed.data;

  const rows = (await sql`
    INSERT INTO project_submissions
      (provider_id, title, category, commodities, location, country, latitude, longitude, claim_numbers, area,
       description, asking_price, currency, commission_percent, photo_links, document_links)
    VALUES (${user.id}, ${d.title}, ${d.category}, ${d.commodities}, ${d.location}, ${d.country}, ${d.latitude},
            ${d.longitude}, ${d.claimNumbers}, ${d.area}, ${d.description}, ${d.askingPrice}, ${d.currency},
            ${d.commissionPercent}, ${d.photoLinks}, ${d.documentLinks})
    RETURNING id`) as { id: string }[];

  await notifyAdmins(`New property submitted for review: ${d.title}`, [
    `Provider: ${user.email ?? user.id}`,
    `Location: ${d.location}, ${d.country}`,
    `Asking: ${formatPrice(d.askingPrice, d.currency)}; commission offered: ${d.commissionPercent}%`,
    "",
    "Review it at https://www.miningpropertymaps.com/admin",
  ]);

  return NextResponse.json({ success: true, id: rows[0]?.id }, { status: 201 });
}
