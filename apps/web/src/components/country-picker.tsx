"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { mono } from "@/lib/fonts";
import type { Country } from "@/lib/countries";

type ListState = { status: "loading" } | { status: "ready"; countries: Country[] } | { status: "error" };

// One request per page load and language, shared by every picker on the page.
const lists = new Map<string, Promise<Country[]>>();
function loadCountries(lang: string) {
  let p = lists.get(lang);
  if (!p) {
    p = fetch(`/api/countries?lang=${lang}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: { countries: Country[] }) => j.countries);
    p.catch(() => lists.delete(lang)); // let a later picker try again
    lists.set(lang, p);
  }
  return p;
}

function useCountries(lang: string): ListState {
  const [state, setState] = useState<ListState>({ status: "loading" });
  useEffect(() => {
    let live = true;
    loadCountries(lang)
      .then((countries) => live && setState({ status: "ready", countries }))
      .catch(() => live && setState({ status: "error" }));
    return () => {
      live = false;
    };
  }, [lang]);
  return state;
}

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

function matches(countries: Country[], query: string) {
  const q = fold(query);
  if (!q) return countries;
  const starts: Country[] = [];
  const contains: Country[] = [];
  for (const c of countries) {
    const label = fold(c.label);
    const name = fold(c.name);
    if (label.startsWith(q) || name.startsWith(q) || c.code.toLowerCase() === q) starts.push(c);
    else if (label.includes(q) || name.includes(q)) contains.push(c);
  }
  return [...starts, ...contains];
}

function findExact(countries: Country[], text: string) {
  const t = fold(text);
  return t ? countries.find((c) => fold(c.label) === t || fold(c.name) === t || c.code.toLowerCase() === t) : undefined;
}

/**
 * Country field backed by ONE (onde.earth). Submits the English country name under `name`, like the
 * plain text box it replaces, so stored data and the admin pages don't change. Falls back to a text
 * box if the list can't be loaded.
 */
export function CountryPicker({
  id,
  name,
  defaultValue = "",
  lang = "en",
  invalid,
  onChange,
}: {
  id: string;
  name: string;
  defaultValue?: string;
  lang?: "en" | "es" | "fr";
  invalid?: boolean;
  onChange?: (country: Country | null) => void;
}) {
  const list = useCountries(lang);
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [selected, setSelected] = useState<Country | null>(null);
  const [text, setText] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const countries = list.status === "ready" ? list.countries : [];

  // Turn a stored name ("Canada") into the matching country once the list arrives.
  useEffect(() => {
    if (list.status !== "ready" || !defaultValue) return;
    const c = findExact(list.countries, defaultValue);
    if (c) {
      setSelected(c);
      setText(c.label);
    }
  }, [list, defaultValue]);

  const results = useMemo(
    () => matches(countries, selected && text === selected.label ? "" : text),
    [countries, text, selected]
  );

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  if (list.status === "error") {
    return <Input id={id} name={name} defaultValue={defaultValue} required autoComplete="country-name" aria-invalid={invalid || undefined} />;
  }

  function choose(c: Country | null) {
    setSelected(c);
    setText(c?.label ?? "");
    setOpen(false);
    onChange?.(c);
  }

  function settle() {
    // Leaving the box: keep an exact match, otherwise go back to the last choice.
    const exact = findExact(countries, text);
    if (exact) choose(exact);
    else if (!text.trim()) choose(null);
    else {
      setText(selected?.label ?? "");
      setOpen(false);
    }
  }

  const loading = list.status === "loading";
  const activeId = open && results[active] ? `${listId}-${results[active].code}` : undefined;

  return (
    <div className="relative">
      <input type="hidden" name={name} value={selected?.name ?? ""} />
      <div className="relative">
        {selected && (
          // eslint-disable-next-line @next/next/no-img-element -- static flag from flags.onde.earth
          <img
            src={selected.flag}
            alt=""
            width={20}
            height={15}
            className="pointer-events-none absolute left-3 top-1/2 h-[15px] w-5 -translate-y-1/2 object-cover"
          />
        )}
        <Input
          ref={inputRef}
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeId}
          aria-invalid={invalid || undefined}
          autoComplete="off"
          placeholder={loading ? "Loading countries…" : "Start typing a country"}
          disabled={loading}
          value={text}
          className={`${selected ? "pl-10" : ""} pr-9`}
          onChange={(e) => {
            setText(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onBlur={(e) => {
            if (listRef.current?.contains(e.relatedTarget as Node)) return;
            settle();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
              setActive((i) => Math.min(i + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((i) => Math.max(i - 1, 0));
            } else if (e.key === "Enter" && open) {
              e.preventDefault();
              if (results[active]) choose(results[active]);
            } else if (e.key === "Escape") {
              setOpen(false);
              setText(selected?.label ?? "");
            }
          }}
        />
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      </div>

      {open && !loading && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Countries"
          className="absolute z-40 mt-1 max-h-72 w-full overflow-y-auto border border-border bg-card shadow-[0_12px_32px_rgba(0,0,0,0.6)]"
        >
          {results.length === 0 ? (
            <li className="px-3 py-3 text-sm text-muted-foreground">No country matches “{text}”.</li>
          ) : (
            results.map((c, i) => {
              const on = selected?.code === c.code;
              return (
                <li
                  key={c.code}
                  id={`${listId}-${c.code}`}
                  data-index={i}
                  role="option"
                  aria-selected={on}
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => {
                    choose(c);
                    inputRef.current?.focus();
                  }}
                  className={`flex cursor-pointer items-center gap-3 px-3 py-2 text-sm ${
                    i === active ? "bg-primary/15 text-white" : "text-white/85"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- static flag from flags.onde.earth */}
                  <img src={c.flag} alt="" width={20} height={15} loading="lazy" className="h-[15px] w-5 shrink-0 object-cover" />
                  <span className="flex-1 truncate">{c.label}</span>
                  <span className={`text-[10px] tracking-[0.14em] text-muted-foreground ${mono.className}`}>{c.code}</span>
                  {on && <Check className="h-3.5 w-3.5 text-primary" />}
                </li>
              );
            })
          )}
        </ul>
      )}

      <p className={`mt-1 text-right text-[10px] tracking-wide text-muted-foreground/70 ${mono.className}`}>
        Data by{" "}
        <a href="https://onde.earth" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-white">
          Onde
        </a>
      </p>
    </div>
  );
}
