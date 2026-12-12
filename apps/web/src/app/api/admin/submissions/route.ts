import { NextRequest, NextResponse } from "next/server";
import { authorize } from "@/lib/rolesServer";
import { STATUSES } from "@/lib/clientSpace";

/** Property submissions for review. ?status=pending (default) | approved | rejected | all */
export async function GET(request: NextRequest) {
  const caller = await authorize(request, ["admin"]);
  if (caller instanceof NextResponse) return caller;
  const status = request.nextUrl.searchParams.get("status") ?? "pending";
  const filter = (STATUSES as readonly string[]).includes(status) ? status : null;

  const submissions = await caller.sql`
    SELECT s.id, s.status, s.title, s.category, s.commodities, s.location, s.country, s.latitude, s.longitude,
           s.claim_numbers AS "claimNumbers", s.area, s.description, s.asking_price AS "askingPrice", s.currency,
           s.commission_percent AS "commissionPercent",
           -- to_jsonb: works before migration 056 adds these columns.
           COALESCE(to_jsonb(s) ->> 'commission_type', 'percent') AS "commissionType",
           to_jsonb(s) ->> 'commission_amount' AS "commissionAmount",
           to_jsonb(s) ->> 'other_commodities' AS "otherCommodities", s.photo_links AS "photoLinks",
           s.document_links AS "documentLinks",
           (SELECT count(*)::int FROM submission_files f WHERE f.submission_id = s.id AND f.kind = 'photo') AS "photoCount",
           (SELECT count(*)::int FROM submission_files f WHERE f.submission_id = s.id AND f.kind = 'document') AS "documentCount",
           s.created_at AS "createdAt", s.reviewed_at AS "reviewedAt",
           s.review_note AS "reviewNote", s.project_id AS "projectId",
           u.name AS "providerName", u.email AS "providerEmail", rv.email AS "reviewedBy"
    FROM project_submissions s
    JOIN neon_auth."user" u ON u.id = s.provider_id
    LEFT JOIN neon_auth."user" rv ON rv.id = s.reviewed_by
    WHERE ${filter}::text IS NULL OR s.status = ${filter}
    ORDER BY (s.status = 'pending') DESC, s.created_at DESC
    LIMIT 200`;
  return NextResponse.json({ submissions });
}
