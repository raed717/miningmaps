import { NextRequest, NextResponse } from "next/server";
import { authorize, notifyAdmins, readJson } from "@/lib/rolesServer";
import { LISTING_TYPES, PROVIDER_TYPES, providerRequestSchema } from "@/lib/clientSpace";

/** A client applies to become a provider. One open application at a time. */
export async function POST(request: NextRequest) {
  const caller = await authorize(request);
  if (caller instanceof NextResponse) return caller;
  const { sql, user, role } = caller;
  if (role !== "client") {
    return NextResponse.json({ error: "Your account can already submit properties." }, { status: 409 });
  }

  const body = await readJson(request);
  if (body instanceof NextResponse) return body;
  const parsed = providerRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }
  const d = parsed.data;

  try {
    await sql`
      INSERT INTO provider_requests
        (user_id, provider_type, listing_types, company, website, phone, country, motivation, listings_description)
      VALUES (${user.id}, ${d.providerType}, ${d.listingTypes}, ${d.company}, ${d.website}, ${d.phone},
              ${d.country}, ${d.motivation}, ${d.listingsDescription})`;
  } catch (error) {
    if ((error as { code?: string }).code === "23505") {
      return NextResponse.json({ error: "You already have an application under review." }, { status: 409 });
    }
    console.error("Failed to save provider request:", error);
    return NextResponse.json({ error: "Failed to save your application" }, { status: 500 });
  }

  await notifyAdmins("New provider application", [
    `Account: ${user.email ?? user.id}`,
    `Type: ${PROVIDER_TYPES[d.providerType]}`,
    `Wants to list: ${d.listingTypes.map((t) => LISTING_TYPES[t]).join(", ")}`,
    `Country: ${d.country}`,
    "",
    "Review it at https://www.miningpropertymaps.com/admin",
  ]);

  return NextResponse.json({ success: true }, { status: 201 });
}
