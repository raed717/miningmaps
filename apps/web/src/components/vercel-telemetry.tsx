"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * The password reset link puts a one-time token in the URL (/reset-password?token=...), and both
 * Vercel scripts report full page URLs. Drop that page's query string so the token never leaves the browser.
 */
function redactResetToken<T extends { url: string }>(event: T): T {
  const url = new URL(event.url, window.location.origin);
  if (!/^\/reset-password\/?$/.test(url.pathname)) return event;
  return { ...event, url: url.origin + url.pathname };
}

export function SiteAnalytics() {
  return <Analytics beforeSend={redactResetToken} />;
}

export function SiteSpeedInsights() {
  return <SpeedInsights beforeSend={redactResetToken} />;
}
