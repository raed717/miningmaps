"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type Props = {
  children: ReactNode;
  /** Plain text of the summary; re-measures overflow when it changes. */
  text: string;
  readMore: string;
  showLess: string;
  className?: string;
  /** Clamp when collapsed (a literal Tailwind class so it gets generated). */
  clampClassName?: string;
  /** Spacing around the block. */
  wrapperClassName?: string;
};

/**
 * Clamps a card summary to 4 lines and shows a "Read more" toggle only when the text actually overflows.
 * The toggle sits above the card's full-size link (z-20) and doesn't trigger navigation.
 */
export function ExpandableSummary({
  children,
  text,
  readMore,
  showLess,
  className = "",
  clampClassName = "line-clamp-4",
  wrapperClassName = "mb-6",
}: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      if (expanded) return;
      setOverflows(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text, expanded]);

  return (
    <div className={wrapperClassName}>
      <p ref={ref} className={`${className} ${expanded ? "" : clampClassName}`}>
        {children}
      </p>
      {(overflows || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setExpanded((v) => !v);
          }}
          className="relative z-20 mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-primary transition-colors hover:text-white"
        >
          {expanded ? showLess : readMore}
          <ChevronDown className={`h-3 w-3 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      )}
    </div>
  );
}
