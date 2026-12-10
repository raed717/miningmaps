"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, LogIn, MailCheck, Save, Send, ShieldCheck } from "lucide-react";
import { isAuthError } from "@neondatabase/auth";
import { AuthErrorBox, AuthShell, ButtonSpinner } from "@/components/auth-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/authClient";
import { mono } from "@/lib/fonts";

const submitClass = "w-full gap-2 uppercase tracking-widest text-xs font-bold";

function BackToSignIn() {
  return (
    <p className={`mt-6 text-[10px] uppercase tracking-[0.18em] text-muted-foreground ${mono.className}`}>
      <Link href="/sign-in" className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline">
        <ArrowLeft className="h-3 w-3" /> Back to sign in
      </Link>
    </p>
  );
}

/** /forgot-password: Neon Auth emails a link to /reset-password?token=... (valid 1 hour). */
export function ForgotPasswordPage() {
  const [sentTo, setSentTo] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = (new FormData(e.currentTarget).get("email") as string).trim();
    setLoading(true);
    setErrorMsg("");
    try {
      const { error } = await authClient.requestPasswordReset({
        email,
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) setErrorMsg(error.message || "Could not send the reset link. Please try again.");
      else setSentTo(email);
    } catch (err) {
      setErrorMsg(isAuthError(err) && err.message ? err.message : "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell code="ACCESS_RECOVERY" title="Forgot" accent="Password">
      {sentTo ? (
        // Same message whether or not the account exists, so the form can't be used to look up members.
        <div role="status" className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white">
            <MailCheck className="h-4 w-4 shrink-0 text-primary" /> Check your email
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            If an account exists for <span className="break-all font-semibold text-white">{sentTo}</span>, we have
            sent it a link to set a new password. The link works for 1 hour.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Nothing after a few minutes? Look in your spam folder, or check the address and try again.
          </p>
          <Button type="button" variant="outline" className={submitClass} onClick={() => setSentTo("")}>
            Try again
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Enter the email you signed up with and we will send you a link to set a new password.
          </p>
          <div className="space-y-1.5">
            <Label htmlFor="forgot-email">Email *</Label>
            <Input
              id="forgot-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
            />
          </div>
          <Button type="submit" disabled={loading} className={submitClass}>
            {loading ? <ButtonSpinner /> : <Send className="h-3.5 w-3.5" />}
            Send reset link
          </Button>
          {errorMsg && <AuthErrorBox>{errorMsg}</AuthErrorBox>}
        </form>
      )}
      <BackToSignIn />
    </AuthShell>
  );
}

/** /reset-password: opened from the email. The auth server adds ?token=..., or ?error=INVALID_TOKEN. */
export function ResetPasswordPage() {
  // Browser-only view (ssr: false in App.tsx), so reading the URL during render is safe.
  const [token] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.has("error") ? null : params.get("token");
  });
  const [state, setState] = useState<"form" | "invalid" | "done">(token ? "form" : "invalid");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!token) return;
    const form = new FormData(e.currentTarget);
    const newPassword = form.get("password") as string;
    if (newPassword !== form.get("confirm")) return setErrorMsg("The two passwords do not match");

    setLoading(true);
    setErrorMsg("");
    const onError = (error: { code?: string; message?: string }) => {
      // Used or expired since the page was opened. The Neon SDK reports the server's INVALID_TOKEN as "bad_jwt".
      if (error.code === "INVALID_TOKEN" || error.code === "bad_jwt") setState("invalid");
      else setErrorMsg(error.message || "Could not save your new password. Please try again.");
    };
    try {
      const { error } = await authClient.resetPassword({ newPassword, token });
      if (error) onError(error);
      else setState("done");
    } catch (err) {
      if (isAuthError(err)) onError(err);
      else setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (state === "done") {
    return (
      <AuthShell code="ACCESS_RESTORED" title="Password" accent="Updated">
        <div role="status" className="space-y-5">
          <p className="flex items-center gap-2 text-sm leading-relaxed text-muted-foreground">
            <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
            Your new password is saved. You can sign in with it now.
          </p>
          <Button asChild className={submitClass}>
            <Link href="/sign-in">
              <LogIn className="h-3.5 w-3.5" /> Sign in
            </Link>
          </Button>
        </div>
      </AuthShell>
    );
  }

  if (state === "invalid") {
    return (
      <AuthShell code="LINK_EXPIRED" title="Link" accent="Not Valid">
        <div className="space-y-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            This reset link has expired or was already used. Links work once, for 1 hour. Request a new one to
            continue.
          </p>
          <Button asChild className={submitClass}>
            <Link href="/forgot-password">
              <Send className="h-3.5 w-3.5" /> Request a new link
            </Link>
          </Button>
        </div>
        <BackToSignIn />
      </AuthShell>
    );
  }

  return (
    <AuthShell code="ACCESS_RECOVERY" title="Set New" accent="Password">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="reset-password">New password *</Label>
          <Input
            id="reset-password"
            name="password"
            type="password"
            required
            minLength={8}
            maxLength={128}
            autoComplete="new-password"
            placeholder="At least 8 characters"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reset-confirm">Repeat new password *</Label>
          <Input
            id="reset-confirm"
            name="confirm"
            type="password"
            required
            minLength={8}
            maxLength={128}
            autoComplete="new-password"
          />
        </div>
        <Button type="submit" disabled={loading} className={submitClass}>
          {loading ? <ButtonSpinner /> : <Save className="h-3.5 w-3.5" />}
          Save new password
        </Button>
        {errorMsg && <AuthErrorBox>{errorMsg}</AuthErrorBox>}
      </form>
      <BackToSignIn />
    </AuthShell>
  );
}
