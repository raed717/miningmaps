import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Server only (uses TURNSTILE_SECRET_KEY): never import this from a client component.
 *
 * Sign-up CAPTCHA (Cloudflare Turnstile).
 *
 * Neon Auth has no CAPTCHA option, so the check happens on our side: the sign-up form sends the
 * Turnstile token to /api/captcha before it calls Neon Auth; we verify it with Cloudflare and return a
 * short-lived "pass" signed with our secret and bound to the email. /api/profile requires that pass to
 * create a profile or subscribe to the newsletter, so an account made by calling Neon Auth directly
 * gets neither.
 *
 * Off when TURNSTILE_SECRET_KEY is not set (local dev without keys, or before the keys are added in
 * Vercel): then /api/captcha returns no pass and /api/profile doesn't ask for one.
 */

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
export const CAPTCHA_ACTION = "sign-up";
const PASS_TTL_SECONDS = 15 * 60;

export function captchaEnabled(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

export type TurnstileResult = { ok: true } | { ok: false; reason: string };

/** Asks Cloudflare whether the token is valid, unused, and was issued for the sign-up action. */
export async function verifyTurnstile(token: string, remoteIp: string | null): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: false, reason: "not-configured" };
  if (!token || token.length > 2048) return { ok: false, reason: "bad-token" };

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  try {
    const res = await fetch(SITEVERIFY_URL, { method: "POST", body, cache: "no-store" });
    const data = (await res.json()) as { success?: boolean; action?: string; "error-codes"?: string[] };
    if (!data.success) return { ok: false, reason: (data["error-codes"] ?? []).join(",") || "failed" };
    // Cloudflare's test keys return an empty action; real keys return the one the widget was given.
    if (data.action && data.action !== CAPTCHA_ACTION) return { ok: false, reason: "wrong-action" };
    return { ok: true };
  } catch (error) {
    console.error("Turnstile verification failed:", error);
    return { ok: false, reason: "unreachable" };
  }
}

function passKey(): Buffer {
  // A key derived from the Turnstile secret, so no extra env var is needed.
  return createHmac("sha256", process.env.TURNSTILE_SECRET_KEY ?? "").update("captcha-pass-v1").digest();
}

function sign(email: string, expires: number): string {
  return createHmac("sha256", passKey()).update(`${email.trim().toLowerCase()}.${expires}`).digest("base64url");
}

/** A pass for this email, valid for 15 minutes: `<expires>.<signature>`. */
export function createCaptchaPass(email: string): string {
  const expires = Math.floor(Date.now() / 1000) + PASS_TTL_SECONDS;
  return `${expires}.${sign(email, expires)}`;
}

/** True if the pass was issued by us, for this email, and hasn't expired. */
export function checkCaptchaPass(pass: unknown, email: string): boolean {
  if (typeof pass !== "string" || !captchaEnabled()) return false;
  const [expiresText, signature] = pass.split(".");
  const expires = Number(expiresText);
  if (!Number.isInteger(expires) || !signature || expires < Date.now() / 1000) return false;
  const expected = Buffer.from(sign(email, expires));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** The visitor's IP as Vercel reports it (first entry of x-forwarded-for). */
export function requestIp(request: Request): string | null {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip");
}
