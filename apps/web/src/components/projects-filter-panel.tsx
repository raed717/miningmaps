"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Activity, BadgeCheck, Gem, Layers, RotateCcw, Search, SlidersHorizontal, Tag, X } from "lucide-react";
import { mono } from "@/lib/fonts";
import type { ProjectsPageTranslation } from "@/lib/i18n/types";

export type SaleFilter = "all" | "for-sale" | "sold";

export type FilterOption = {
  /** Value stored in the page's activeFilter (English, e.g. "Gold", "Fossils"). */
  value: string;
  label: string;
  /** Projects shown if this option were picked, given the other filters and the search. */
  count: number;
  /** Element symbol shown in a small tile (commodities only). */
  symbol?: string;
};

type PanelProps = {
  t: Pick<ProjectsPageTranslation, "controls" | "filters">;
  /** Show the search box inside the panel (desktop sidebar); the mobile toolbar has its own. */
  withSearch?: boolean;
  search: string;
  onSearch: (value: string) => void;
  /** Hidden on the for-sale-only page, where the status is fixed. */
  withStatus: boolean;
  sale: SaleFilter;
  onSale: (value: SaleFilter) => void;
  saleCounts: Record<SaleFilter, number>;
  active: string | null;
  onActive: (value: string | null) => void;
  commodities: FilterOption[];
  specimenGroup: FilterOption;
  specimens: FilterOption[];
};

/** Status, commodity and specimen filters. Used by the desktop sidebar and the mobile drawer. */
export function ProjectsFilterPanel({
  t,
  withSearch,
  search,
  onSearch,
  withStatus,
  sale,
  onSale,
  saleCounts,
  active,
  onActive,
  commodities,
  specimenGroup,
  specimens,
}: PanelProps) {
  const toggle = (value: string) => onActive(active === value ? null : value);

  return (
    <div className={`space-y-7 ${mono.className}`}>
      {withSearch && (
        <FilterSection title={t.filters.search}>
          <SearchBox value={search} onChange={onSearch} placeholder={t.controls.searchPlaceholder} />
        </FilterSection>
      )}

      {withStatus && (
        <FilterSection title={t.filters.status}>
          <div role="radiogroup" aria-label={t.filters.status} className="space-y-1">
            <FilterRow
              role="radio"
              selected={sale === "all"}
              onClick={() => onSale("all")}
              tone="primary"
              icon={<Layers className="h-3.5 w-3.5" />}
              label={t.controls.all}
              count={saleCounts.all}
            />
            <FilterRow
              role="radio"
              selected={sale === "for-sale"}
              onClick={() => onSale("for-sale")}
              tone="secondary"
              icon={<Tag className="h-3.5 w-3.5" />}
              label={t.controls.forSale}
              count={saleCounts["for-sale"]}
            />
            <FilterRow
              role="radio"
              selected={sale === "sold"}
              onClick={() => onSale("sold")}
              tone="amber"
              icon={<BadgeCheck className="h-3.5 w-3.5" />}
              label={t.controls.sold}
              count={saleCounts.sold}
            />
          </div>
        </FilterSection>
      )}

      <FilterSection title={t.filters.commodities}>
        <div className="grid grid-cols-2 gap-1.5">
          {commodities.map((c) => (
            <ElementTile
              key={c.value}
              symbol={c.symbol ?? "?"}
              label={c.label}
              count={c.count}
              selected={active === c.value}
              onClick={() => toggle(c.value)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title={t.filters.specimens}>
        <div className="space-y-1">
          <FilterRow
            selected={active === specimenGroup.value}
            onClick={() => toggle(specimenGroup.value)}
            tone="primary"
            icon={<Gem className="h-3.5 w-3.5" />}
            label={specimenGroup.label}
            count={specimenGroup.count}
          />
          <div className="ml-[1.1rem] space-y-1 border-l border-border pl-2">
            {specimens.map((s) => (
              <FilterRow
                key={s.value}
                selected={active === s.value}
                onClick={() => toggle(s.value)}
                tone="primary"
                label={s.label}
                count={s.count}
                compact
              />
            ))}
          </div>
        </div>
      </FilterSection>
    </div>
  );
}

function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
        <span className="h-px w-3 bg-primary/60" aria-hidden="true" />
        {title}
      </h3>
      {children}
    </section>
  );
}

const TONES = {
  primary: {
    on: "border-primary/70 bg-primary/12 text-white before:bg-primary",
    count: "bg-primary text-black",
    hover: "hover:border-primary/50 hover:text-primary",
  },
  secondary: {
    on: "border-secondary/70 bg-secondary/10 text-white before:bg-secondary",
    count: "bg-secondary text-black",
    hover: "hover:border-secondary/50 hover:text-secondary",
  },
  amber: {
    on: "border-amber-500/70 bg-amber-500/10 text-white before:bg-amber-500",
    count: "bg-amber-500 text-black",
    hover: "hover:border-amber-500/50 hover:text-amber-500",
  },
} as const;

function FilterRow({
  selected,
  onClick,
  tone,
  icon,
  label,
  count,
  compact,
  role,
}: {
  selected: boolean;
  onClick: () => void;
  tone: keyof typeof TONES;
  icon?: ReactNode;
  label: string;
  count: number;
  compact?: boolean;
  role?: "radio";
}) {
  const style = TONES[tone];
  const empty = count === 0 && !selected;
  return (
    <button
      type="button"
      onClick={onClick}
      role={role}
      aria-checked={role ? selected : undefined}
      aria-pressed={role ? undefined : selected}
      className={`relative flex w-full items-center gap-2.5 border px-2.5 text-left text-[11px] font-bold uppercase tracking-[0.16em] transition-colors before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:content-[''] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
        compact ? "min-h-9 py-1.5" : "min-h-10 py-2"
      } ${
        selected
          ? style.on
          : `border-transparent text-muted-foreground before:bg-transparent ${style.hover} ${empty ? "opacity-45" : ""}`
      }`}
    >
      {icon && <span className="flex shrink-0 items-center">{icon}</span>}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <span
        className={`shrink-0 px-1.5 py-0.5 text-[9px] font-extrabold tabular-nums ${
          selected ? style.count : "border border-border text-[#777]"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

/** Periodic-table style commodity button: symbol, name and count. */
function ElementTile({
  symbol,
  label,
  count,
  selected,
  onClick,
}: {
  symbol: string;
  label: string;
  count: number;
  selected: boolean;
  onClick: () => void;
}) {
  const empty = count === 0 && !selected;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      title={label}
      className={`group/tile relative flex min-h-14 flex-col justify-between border px-2.5 pt-1.5 pb-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary ${
        selected
          ? "border-secondary bg-secondary/12 shadow-[inset_0_0_0_1px_var(--color-secondary)]"
          : `border-border bg-background/60 hover:border-secondary/60 ${empty ? "opacity-45" : ""}`
      }`}
    >
      <span className="flex items-start justify-between gap-1">
        <span
          className={`text-lg leading-none font-extrabold normal-case tracking-tight transition-colors ${
            selected ? "text-secondary" : "text-zinc-200 group-hover/tile:text-secondary"
          }`}
        >
          {symbol}
        </span>
        <span
          className={`px-1 py-px text-[9px] font-extrabold tabular-nums ${
            selected ? "bg-secondary text-black" : "text-[#777]"
          }`}
        >
          {count}
        </span>
      </span>
      <span
        className={`mt-1 truncate text-[9px] font-bold uppercase tracking-[0.16em] ${
          selected ? "text-white" : "text-muted-foreground"
        }`}
      >
        {label}
      </span>
    </button>
  );
}

export function SearchBox({
  value,
  onChange,
  placeholder,
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <Search className="h-4 w-4 text-primary" />
      </div>
      <input
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={placeholder}
        className={`w-full border border-border bg-card py-2.5 pr-9 pl-9 text-[11px] uppercase tracking-[0.06em] text-white placeholder-[#555] transition-all focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none [&::-webkit-search-cancel-button]:hidden ${mono.className}`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-muted-foreground hover:text-primary"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      {value && (
        <Activity className="pointer-events-none absolute top-1/2 right-9 h-3.5 w-3.5 -translate-y-1/2 animate-pulse text-secondary" />
      )}
    </div>
  );
}

/** Header strip of the sidebar / drawer: title, active-filter count and reset. */
export function FilterPanelHeader({
  title,
  activeCount,
  resetLabel,
  onReset,
  children,
}: {
  title: string;
  activeCount: number;
  resetLabel: string;
  onReset: () => void;
  children?: ReactNode;
}) {
  return (
    <div className={`flex items-center justify-between gap-3 ${mono.className}`}>
      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-white">
        <SlidersHorizontal className="h-4 w-4 text-primary" />
        {title}
        {activeCount > 0 && (
          <span className="bg-primary px-1.5 py-0.5 text-[9px] font-extrabold text-black tabular-nums">{activeCount}</span>
        )}
      </div>
      <div className="flex items-center gap-1">
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-2 py-1.5 text-[10px] font-bold whitespace-nowrap uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary"
          >
            <RotateCcw className="h-3 w-3" />
            {resetLabel}
          </button>
        )}
        {children}
      </div>
    </div>
  );
}

/** Slide-in filter drawer for screens below `lg`. */
export function FilterDrawer({
  open,
  onClose,
  title,
  closeLabel,
  header,
  footer,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  // Rendered into <body>: the page's <main> is a stacking context (z-10) below the sticky site
  // header (z-50), so a drawer inside it would slide under the header.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-60 lg:hidden" role="dialog" aria-modal="true" aria-label={title}>
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.div
            className="absolute inset-y-0 left-0 flex w-[min(22rem,88vw)] flex-col border-r border-primary/40 bg-background shadow-[8px_0_40px_rgba(0,0,0,0.6)]"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 border-b border-border py-2.5 pr-2.5 pl-4">
              <div className="min-w-0 flex-1">{header}</div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5">{children}</div>
            <div className="border-t border-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
