import { NextRequest, NextResponse } from "next/server";
import { authorize, notifyAdmins, readJson } from "@/lib/rolesServer";
import { fileCounts, formatCommission, formatPrice, submissionSchema } from "@/lib/clientSpace";

const PROVIDERS = ["provider", "admin"] as const;

/** The caller's own property submissions, newest first. */
export async function GET(request: NextRequest) {
  const caller = await authorize(request, PROVIDERS);
  if (caller instanceof NextResponse) return caller;
  const { sql, user } = caller;

  const submissions = await sql`
    SELECT id, status, title, category, commodities, location, country, asking_price AS "askingPrice", currency,
           commission_percent AS "commissionPercent",
           -- to_jsonb: the list keeps working before migration 056 adds these columns.
           COALESCE(to_jsonb(s) ->> 'commission_type', 'percent') AS "commissionType",
           to_jsonb(s) ->> 'commission_amount' AS "commissionAmount",
           (SELECT count(*)::int FROM submission_files f WHERE f.submission_id = s.id AND f.kind = 'photo') AS "photoCount",
           (SELECT count(*)::int FROM submission_files f WHERE f.submission_id = s.id AND f.kind = 'document') AS "documentCount",
           created_at AS "createdAt", reviewed_at AS "reviewedAt",
           review_note AS "reviewNote", project_id AS "projectId"
    FROM project_submissions s WHERE provider_id = ${user.id}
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

  // One statement: save the submission and attach its files, or do neither. Only the caller's own uploaded
  // files that aren't in another submission count.
  const rows = (await sql`
    WITH wanted AS (
      SELECT id, 'photo' AS kind, n FROM unnest(${d.photoIds}::uuid[]) WITH ORDINALITY AS p(id, n)
      UNION ALL
      SELECT id, 'document', n FROM unnest(${d.documentIds}::uuid[]) WITH ORDINALITY AS d(id, n)
    ), files AS (
      SELECT f.id, w.n FROM submission_files f JOIN wanted w ON w.id = f.id AND w.kind = f.kind
      WHERE f.owner_id = ${user.id} AND f.submission_id IS NULL AND f.status = 'ready'
      FOR UPDATE OF f
    ), s AS (
      INSERT INTO project_submissions
        (provider_id, title, category, commodities, location, country, latitude, longitude, claim_numbers, area,
         description, asking_price, currency, commission_type, commission_percent, commission_amount,
         other_commodities, photo_links, document_links)
      SELECT ${user.id}::uuid, ${d.title}::text, ${d.category}::text, ${d.commodities}::text[], ${d.location}::text,
             ${d.country}::text, ${d.latitude}::float8, ${d.longitude}::float8, ${d.claimNumbers}::text,
             ${d.area}::text, ${d.description}::text, ${d.askingPrice}::numeric, ${d.currency}::text,
             ${d.commissionType}::text, ${d.commissionPercent}::numeric, ${d.commissionAmount}::numeric,
             ${d.otherCommodities}::text, ${d.photoLinks}::text, ${d.documentLinks}::text
      WHERE (SELECT count(*) FROM files) = (SELECT count(*) FROM wanted)
      RETURNING id
    ), attached AS (
      UPDATE submission_files f SET submission_id = s.id, position = files.n FROM s, files WHERE f.id = files.id
    )
    SELECT id FROM s`) as { id: string }[];
  if (!rows.length) {
    return NextResponse.json(
      { error: "Some uploaded files are no longer available. Remove them and add them again." },
      { status: 409 }
    );
  }

  await notifyAdmins(`New property submitted for review: ${d.title}`, [
    `Provider: ${user.email ?? user.id}`,
    `Location: ${d.location}, ${d.country}`,
    `Asking: ${formatPrice(d.askingPrice, d.currency)}; commission offered: ${formatCommission(d, d.currency)}`,
    `Files: ${fileCounts(d.photoIds.length, d.documentIds.length) || "none"}`,
    "",
    "Review it at https://www.miningpropertymaps.com/admin",
  ]);

  return NextResponse.json({ success: true, id: rows[0].id }, { status: 201 });
}
