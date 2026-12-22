import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { captchaEnabled, createCaptchaPass, requestIp, verifyTurnstile } from "@/lib/captcha";

const schema = z.object({
  token: z.string().max(2048).optional(),
  email: z.string().trim().email().max(320),
});

/**
 * Called by the sign-up form before it creates the account: checks the Turnstile token and returns a
 * 15-minute pass bound to the email, which /api/profile asks for. See src/lib/captcha.ts.
 */
export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  // CAPTCHA not configured: nothing to check, and /api/profile won't ask for a pass.
  if (!captchaEnabled()) return NextResponse.json({ pass: null }, { status: 200 });

  const result = await verifyTurnstile(parsed.data.token ?? "", requestIp(request));
  if (!result.ok) {
    const status = result.reason === "unreachable" ? 503 : 403;
    const error =
      status === 503
        ? "The security check is unavailable right now. Please try again in a minute."
        : "The security check failed or expired. Please try again.";
    return NextResponse.json({ error }, { status });
  }

  return NextResponse.json({ pass: createCaptchaPass(parsed.data.email) }, { status: 200 });
}
