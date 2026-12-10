"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { AlertCircle, KeyRound } from "lucide-react";
import { inter, mono } from "@/lib/fonts";

/** Page frame shared by sign-in, sign-up and the password reset pages. */
export function AuthShell({
  code,
  title,
  accent,
  children,
}: {
  /** Small label above the title, e.g. "SECURE_LOGIN". */
  code: string;
  title: string;
  /** Second title line, in the primary colour. */
  accent: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden bg-background text-foreground ${inter.className}`}
    >
      <div className="pointer-events-none fixed inset-0 z-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 mx-auto max-w-xl px-4 py-20 md:px-8 md:py-28">
        <div className="mb-10 border-l-4 border-primary pl-5 md:pl-8">
          <div
            className={`mb-5 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-primary ${mono.className}`}
          >
            <KeyRound className="h-4 w-4" /> {code}
          </div>
          <h1 className="text-4xl font-extrabold uppercase tracking-tighter leading-[0.88] md:text-5xl">
            {title}
            <br />
            <span className="text-primary">{accent}</span>
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-border bg-card/70 backdrop-blur-sm px-5 py-6 md:px-8 md:py-8"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

export function AuthErrorBox({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex items-center gap-2 border border-primary/40 bg-primary/10 px-4 py-3 text-xs font-bold uppercase tracking-widest text-primary"
    >
      <AlertCircle className="h-4 w-4 shrink-0" />
      {children}
    </div>
  );
}

export function ButtonSpinner() {
  return (
    <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
  );
}
