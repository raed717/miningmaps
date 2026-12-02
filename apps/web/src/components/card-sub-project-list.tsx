"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { mono } from "@/lib/fonts";

type Sub = { id: string; title: string; href: string };

const VISIBLE = 3;

/**
 * Sub-projects on a project card. Long lists show the first three and a "+N" toggle so a card
 * with many client projects doesn't stretch its whole row; every item shows while searching
 * (`showAll`) so a matching sub-project is never hidden. Sits above the card's full-size link.
 */
export function CardSubProjectList({
  label,
  subs,
  showAll,
  moreLabel,
  lessLabel,
  renderTitle,
  className = "",
}: {
  label: string;
  subs: Sub[];
  showAll?: boolean;
  /** "{count}" is replaced by the number of hidden items. */
  moreLabel: string;
  lessLabel: string;
  renderTitle: (title: string) => ReactNode;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  if (subs.length === 0) return null;
  const open = showAll || expanded || subs.length <= VISIBLE + 1;
  const shown = open ? subs : subs.slice(0, VISIBLE);

  return (
    <div className={`relative z-20 mb-3 border-l-2 border-primary/30 pl-3 ${mono.className} ${className}`}>
      <span className="mb-1.5 block text-[9px] uppercase tracking-[0.2em] text-primary">{label}</span>
      <ul className="space-y-1">
        {shown.map((sub) => (
          <li key={sub.id}>
            <Link
              href={sub.href}
              className="group/sub flex w-full items-start gap-1.5 text-left text-[11px] uppercase leading-snug tracking-[0.12em] text-muted-foreground transition-colors hover:text-primary"
            >
              <span className="text-primary/40 transition-colors group-hover/sub:text-primary">&rsaquo;</span>
              <span className="line-clamp-1">{renderTitle(sub.title)}</span>
            </Link>
          </li>
        ))}
      </ul>
      {!showAll && subs.length > VISIBLE + 1 && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setExpanded((v) => !v);
          }}
          className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-primary transition-colors hover:text-white"
        >
          {expanded ? lessLabel : moreLabel.replace("{count}", String(subs.length - VISIBLE))}
          <ChevronDown className={`h-3 w-3 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      )}
    </div>
  );
}
