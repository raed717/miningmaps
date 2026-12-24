"use client";

import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { inter, mono } from "@/lib/fonts";
import type { ReviewStatus } from "@/lib/clientSpace";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 border border-primary bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition-colors hover:bg-primary/85 disabled:cursor-not-allowed disabled:opacity-50";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 border border-border bg-card px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-50";
export const btnDanger =
  "inline-flex items-center justify-center gap-2 border border-red-500/60 bg-red-500/10 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-red-300 transition-colors hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50";

/** Page frame shared by /provider and /admin: grid backdrop, kicker line and two-line title. */
export function PageShell({
  kicker,
  icon,
  title,
  accent,
  wide,
  children,
}: {
  kicker: string;
  icon: ReactNode;
  title: string;
  accent: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`relative min-h-screen w-full overflow-x-hidden bg-background text-foreground ${inter.className}`}>
      <div className="pointer-events-none fixed inset-0 z-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
      <div className={`relative z-10 mx-auto px-4 py-16 md:px-8 md:py-24 ${wide ? "max-w-6xl" : "max-w-3xl"}`}>
        <div className="mb-10 border-l-4 border-primary pl-5 md:pl-8">
          <div className={`mb-5 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-primary ${mono.className}`}>
            {icon} {kicker}
          </div>
          <h1 className="text-4xl font-extrabold uppercase tracking-tighter leading-[0.88] md:text-5xl">
            {title}
            <br />
            <span className="text-primary">{accent}</span>
          </h1>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`border border-border bg-card/70 backdrop-blur-sm px-5 py-6 md:px-8 md:py-8 ${className}`}>{children}</div>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className={`mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground ${mono.className}`}>
      {children}
    </h2>
  );
}

// Waiting = hazard orange (needs attention), approved = terminal green (success), as in DESIGN_SYSTEM.md.
const STATUS_STYLE: Record<ReviewStatus, string> = {
  pending: "border-primary/50 bg-primary/10 text-primary",
  approved: "border-secondary/50 bg-secondary/10 text-secondary",
  rejected: "border-red-500/50 bg-red-500/10 text-red-300",
};
const STATUS_LABEL: Record<ReviewStatus, string> = {
  pending: "Under review",
  approved: "Approved",
  rejected: "Not approved",
};

export function StatusBadge({ status }: { status: ReviewStatus }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] ${STATUS_STYLE[status]} ${mono.className}`}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

/** Label + control + inline error. */
export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && !error && <p className="text-[11px] leading-relaxed text-muted-foreground">{hint}</p>}
      {error && <p className="text-[11px] leading-relaxed text-red-300">{error}</p>}
    </div>
  );
}

export function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" });
}

/** "today", "1 day", "12 days": how long something has been waiting. */
export function waitingFor(value: string) {
  const days = Math.floor((Date.now() - new Date(value).getTime()) / 86_400_000);
  return days <= 0 ? "today" : days === 1 ? "1 day" : `${days} days`;
}

/** Field errors from an API 400 ({ details: { field: [msg] } }) as { field: msg }. */
export function fieldErrors(details: Record<string, string[] | undefined> | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(details ?? {})) if (v?.[0]) out[k] = v[0];
  return out;
}
