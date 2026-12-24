"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Gift, X } from "lucide-react";
import { mono } from "@/lib/fonts";
import { useI18n } from "@/lib/i18n/context";
import { promoTranslations } from "@/lib/i18n/translations/promo";
import { getLocalizedPath, parseLocaleFromPath } from "@/lib/i18n/navigation";

/**
 * Seasonal offer shown once per visitor, a moment after their first page load.
 *
 * To run a new campaign: change the image, the texts in translations/promo.ts, SHOW_UNTIL, and
 * STORAGE_KEY (a new key shows the popup again to people who closed the previous one).
 * Add `?offer` to any URL to preview it even after it was closed.
 */
const STORAGE_KEY = "promo-holiday-2026-seen";
/** The popup stops appearing after this moment (Vancouver time); the image says "Merry Christmas". */
const SHOW_UNTIL = new Date("2027-01-06T23:59:59-08:00");
const DELAY_MS = 1500;

const IMAGE_BASE = "https://res.cloudinary.com/dfytfu2jq/image/upload";
const IMAGE_ID = "v1796224033/Offre_de_No%C3%ABl_Adamson_Geomatics_mrg87j.png";
const IMAGE_WIDTH = 1672;
const IMAGE_HEIGHT = 941;
// Cloudinary resizes and converts (WebP/AVIF) on the fly: ~2 MB PNG -> ~100-200 KB.
const imageUrl = (width: number) => `${IMAGE_BASE}/f_auto,q_auto,w_${width}/${IMAGE_ID}`;
const IMAGE_SRCSET = [640, 960, 1344, 1672].map((w) => `${imageUrl(w)} ${w}w`).join(", ");

/** Pages where an offer would get in the way (forms, signed-in areas). */
const HIDDEN_ON = [
  "/sign-up",
  "/sign-in",
  "/forgot-password",
  "/reset-password",
  "/account",
  "/dashboard",
  "/community",
  "/provider",
  "/admin",
];

export function HolidayOfferPopup() {
  const { locale } = useI18n();
  const t = promoTranslations[locale] || promoTranslations.en;
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const closeRef = useRef<HTMLButtonElement>(null);

  const { cleanPath } = parseLocaleFromPath(pathname.replace(/\/+$/, "") || "/");
  const hiddenHere = HIDDEN_ON.some((p) => cleanPath === p || cleanPath.startsWith(`${p}/`));

  // Decide once, on the first page of the visit. The image is loaded before the popup opens so it
  // never appears empty; if it is slow, the popup opens anyway after a few seconds.
  useEffect(() => {
    if (hiddenHere) return;
    const forced = new URLSearchParams(window.location.search).has("offer");
    let seen = false;
    try {
      seen = window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {}
    if (!forced && (seen || Date.now() > SHOW_UNTIL.getTime())) return;

    let cancelled = false;
    let fallback: number | undefined;
    const show = () => {
      if (cancelled) return;
      cancelled = true;
      window.clearTimeout(fallback);
      setOpen(true);
      try {
        window.localStorage.setItem(STORAGE_KEY, "1");
      } catch {}
    };
    const delay = window.setTimeout(() => {
      const img = new Image();
      img.sizes = "(min-width: 800px) 768px, 100vw";
      img.srcset = IMAGE_SRCSET;
      img.src = imageUrl(1344);
      img.onload = show;
      img.onerror = show;
      fallback = window.setTimeout(show, 4000);
    }, DELAY_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(delay);
      window.clearTimeout(fallback);
    };
    // Only on the first page of the visit, not on every navigation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Leaving for a page where it is hidden (e.g. clicking "Sign up") closes it.
  useEffect(() => {
    if (hiddenHere) setOpen(false);
  }, [hiddenHere]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close]);

  // Portalled to <body> (after mount, so server and first client render match): page wrappers
  // like the projects page's `main` create stacking contexts it must not be trapped in.
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="holiday-offer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          // Above the header (z-50) and the map's drawer (z-1200).
          className="fixed inset-0 z-2000 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="holiday-offer-title"
            aria-describedby="holiday-offer-body"
            initial={{ y: 16, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 16, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-y-auto overscroll-contain border border-primary/50 bg-card shadow-[0_0_80px_rgba(0,0,0,0.7)]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={t.close}
              title={t.close}
              className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center border border-white/20 bg-black/70 text-white backdrop-blur transition-colors hover:border-primary hover:text-primary sm:right-3 sm:top-3"
            >
              <X className="h-4 w-4" />
            </button>

            <Link
              href="/sign-up"
              onClick={close}
              tabIndex={-1}
              className="block shrink-0 bg-white"
            >
              <img
                src={imageUrl(1344)}
                srcSet={IMAGE_SRCSET}
                sizes="(min-width: 800px) 768px, 100vw"
                width={IMAGE_WIDTH}
                height={IMAGE_HEIGHT}
                alt={t.imageAlt}
                decoding="async"
                className="block h-auto w-full"
              />
            </Link>

            <div className="flex flex-col gap-4 border-t border-primary/40 p-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:p-5">
              <div className="min-w-0">
                <div
                  className={`mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary ${mono.className}`}
                >
                  <Gift className="h-3.5 w-3.5" aria-hidden />
                  {t.label}
                </div>
                <h2
                  id="holiday-offer-title"
                  className="text-lg font-extrabold uppercase leading-tight tracking-tight text-white sm:text-xl"
                >
                  {t.title}
                </h2>
                <p id="holiday-offer-body" className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {t.body}{" "}
                  <span className="whitespace-nowrap">
                    {t.codeLabel}{" "}
                    <code
                      className={`border border-primary/40 bg-primary/10 px-1.5 py-0.5 text-xs text-primary ${mono.className}`}
                    >
                      miningpropertymaps
                    </code>
                  </span>
                </p>
              </div>

              <div className={`flex shrink-0 gap-2 ${mono.className}`}>
                <Link
                  href="/sign-up"
                  onClick={close}
                  className="group flex flex-1 items-center justify-center gap-2 border border-primary bg-primary px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-black transition-colors hover:bg-transparent hover:text-primary sm:flex-none"
                >
                  {t.signUp}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={getLocalizedPath("/contact", locale)}
                  onClick={close}
                  className="flex flex-1 items-center justify-center border border-border px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-primary hover:text-primary sm:flex-none"
                >
                  {t.contact}
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
