import { NextRequest, NextResponse } from "next/server";
import { authorize } from "@/lib/rolesServer";
import { STATUSES } from "@/lib/clientSpace";

/** Provider applications for review. ?status=pending (default) | approved | rejected | all */
export async function GET(request: NextRequest) {
  const caller = await authorize(request, ["admin"]);
  if (caller instanceof NextResponse) return caller;
  const status = request.nextUrl.searchParams.get("status") ?? "pending";
  const filter = (STATUSES as readonly string[]).includes(status) ? status : null;

  const requests = await caller.sql`
    SELECT r.id, r.status, r.provider_type AS "providerType", r.listing_types AS "listingTypes", r.company,
           r.website, r.phone, r.country, r.motivation, r.listings_description AS "listingsDescription",
           r.created_at AS "createdAt", r.reviewed_at AS "reviewedAt", r.review_note AS "reviewNote",
           u.name, u.email, p.region, rv.email AS "reviewedBy",
           COALESCE(ur.role, 'client') AS "currentRole"
    FROM provider_requests r
    JOIN neon_auth."user" u ON u.id = r.user_id
    LEFT JOIN user_profiles p ON p.user_id = r.user_id
    LEFT JOIN user_roles ur ON ur.user_id = r.user_id
    LEFT JOIN neon_auth."user" rv ON rv.id = r.reviewed_by
    WHERE ${filter}::text IS NULL OR r.status = ${filter}
    ORDER BY (r.status = 'pending') DESC, r.created_at DESC
    LIMIT 200`;
  return NextResponse.json({ requests });
}
