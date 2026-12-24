"use client";

import { mono } from "@/lib/fonts";

export type CoreSegment = { label: string; value: number; tone: "primary" | "secondary" | "danger" | "muted" | "white" };

const TONE: Record<CoreSegment["tone"], { bar: string; text: string }> = {
  primary: { bar: "bg-primary shadow-[0_0_10px_color-mix(in_oklab,var(--primary)_55%,transparent)]", text: "text-primary" },
  secondary: { bar: "bg-secondary/80", text: "text-secondary" },
  danger: { bar: "bg-red-500/70", text: "text-red-300" },
  muted: { bar: "bg-white/25", text: "text-muted-foreground" },
  white: { bar: "bg-white/70", text: "text-white" },
};

/**
 * A status breakdown drawn like a drill-core log: one strip, each interval as long as its share,
 * with a depth scale underneath and a legend of exact counts.
 */
export function CoreLog({ segments, label }: { segments: CoreSegment[]; label: string }) {
  const total = segments.reduce((n, s) => n + s.value, 0);
  const summary = segments.map((s) => `${s.label} ${s.value}`).join(", ");

  return (
    <figure className="space-y-2" aria-label={`${label}: ${total ? summary : "none yet"}`}>
      <div className="flex h-3 w-full gap-px border border-border bg-background p-px" aria-hidden>
        {total === 0 ? (
          <div className="h-full w-full bg-[repeating-linear-gradient(135deg,transparent_0_4px,rgba(255,255,255,0.08)_4px_5px)]" />
        ) : (
          segments
            .filter((s) => s.value > 0)
            .map((s) => (
              <div
                key={s.label}
                className={`h-full ${TONE[s.tone].bar} motion-safe:transition-[flex-grow] motion-safe:duration-700`}
                style={{ flexGrow: s.value, flexBasis: 0, minWidth: 4 }}
              />
            ))
        )}
      </div>
      {/* Depth ticks every 10% */}
      <div className="relative h-1.5" aria-hidden>
        {Array.from({ length: 11 }, (_, i) => (
          <span
            key={i}
            className={`absolute top-0 w-px ${i % 5 === 0 ? "h-1.5 bg-white/30" : "h-1 bg-white/15"}`}
            style={{ left: `${i * 10}%` }}
          />
        ))}
      </div>
      <figcaption className={`flex flex-wrap gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.16em] ${mono.className}`}>
        {segments.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-1.5 text-muted-foreground">
            <span aria-hidden className={`h-2 w-2 ${TONE[s.tone].bar}`} />
            {s.label}
            <span className={`tabular-nums font-bold ${s.value ? TONE[s.tone].text : "text-white/30"}`}>
              {String(s.value).padStart(2, "0")}
            </span>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
