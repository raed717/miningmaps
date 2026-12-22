"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn, UserPlus } from "lucide-react";
import { AuthErrorBox, AuthShell, ButtonSpinner } from "@/components/auth-shell";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { mono } from "@/lib/fonts";
import { isAuthError } from "@neondatabase/auth";
import { authClient, getAuthToken } from "@/lib/authClient";
import { notifyAuthChanged } from "@/lib/useAuthSession";
import { referralOptions, regionOptions } from "@/lib/profileOptions";
import { TURNSTILE_SITE_KEY, TurnstileWidget, type TurnstileHandle } from "@/components/turnstile-widget";

type Mode = "sign-in" | "sign-up";

export default function AuthPage({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const isSignUp = mode === "sign-up";
  // Sign-up CAPTCHA (src/lib/captcha.ts); skipped when NEXT_PUBLIC_TURNSTILE_SITE_KEY isn't set.
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);

  // Already signed in: go straight to the community page (the post-sign-in landing page).
  useEffect(() => {
    authClient.getSession().then(({ data }) => {
      if (data?.user) router.replace("/community");
    });
  }, [router]);

  function fail(message: string) {
    setErrorMsg(message);
    setStatus("error");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = new FormData(e.currentTarget);
    const email = (form.get("email") as string).trim();
    const password = form.get("password") as string;

    try {
      if (!isSignUp) {
        const { error } = await authClient.signIn.email({ email, password });
        if (error) return fail(error.message || "Invalid email or password");
        notifyAuthChanged();
        router.push("/community");
        return;
      }

      const firstName = (form.get("firstName") as string).trim();
      const lastName = (form.get("lastName") as string).trim();

      if (TURNSTILE_SITE_KEY && !captchaToken) {
        return fail("Please complete the security check above the button.");
      }

      // Check the CAPTCHA before the account exists. Tokens are single-use, so get a new one next time.
      const captchaRes = await fetch("/api/captcha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: captchaToken ?? undefined, email }),
      });
      turnstileRef.current?.reset();
      const captcha = await captchaRes.json().catch(() => ({}));
      if (!captchaRes.ok) return fail(captcha.error || "The security check failed. Please try again.");
      const captchaPass: string | null = captcha.pass ?? null;

      const { error } = await authClient.signUp.email({
        email,
        password,
        name: `${firstName} ${lastName}`,
      });
      if (error) return fail(error.message || "Could not create your account");
      notifyAuthChanged();

      // Managed Auth only stores `name`; save the remaining fields to our profile table.
      const token = await getAuthToken();
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          firstName,
          lastName,
          region: form.get("region"),
          referralSource: form.get("referralSource") || undefined,
          newsletter: form.get("newsletter") === "on",
          captchaPass: captchaPass ?? undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        return fail(data.error || "Account created, but saving your profile failed");
      }

      router.push("/community");
    } catch (err) {
      // The SDK throws (rather than returning `error`) for some HTTP failures, e.g. a wrong password.
      fail(isAuthError(err) && err.message ? err.message : "Network error. Please try again.");
    }
  }

  return (
    <AuthShell
      code={isSignUp ? "ACCESS_REQUEST" : "SECURE_LOGIN"}
      title={isSignUp ? "Create" : "Sign"}
      accent={isSignUp ? "Account" : "In"}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {isSignUp && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="auth-first-name">First Name *</Label>
              <Input id="auth-first-name" name="firstName" required autoComplete="given-name" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="auth-last-name">Last Name *</Label>
              <Input id="auth-last-name" name="lastName" required autoComplete="family-name" />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="auth-email">Email *</Label>
          <Input
            id="auth-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-3">
            <Label htmlFor="auth-password">Password *</Label>
            {!isSignUp && (
              <Link
                href="/forgot-password"
                className={`text-[10px] font-bold uppercase tracking-[0.18em] text-primary hover:underline ${mono.className}`}
              >
                Forgot password?
              </Link>
            )}
          </div>
          <Input
            id="auth-password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete={isSignUp ? "new-password" : "current-password"}
            placeholder={isSignUp ? "At least 8 characters" : undefined}
          />
        </div>

        {isSignUp && (
          <>
            <div className="space-y-1.5">
              <Label htmlFor="auth-region">Region *</Label>
              <Select id="auth-region" name="region" required defaultValue="">
                <option value="" disabled>
                  Select your region...
                </option>
                {regionOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="auth-referral">How did you hear about us?</Label>
              <Select id="auth-referral" name="referralSource" defaultValue="">
                <option value="">Select an option...</option>
                {referralOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
            </div>

            {/* Unchecked by default: CASL requires an explicit opt-in. */}
            <label
              htmlFor="auth-newsletter"
              className="flex cursor-pointer items-start gap-3 border border-border bg-background/60 px-4 py-3 transition-colors hover:border-primary/60"
            >
              <input
                id="auth-newsletter"
                name="newsletter"
                type="checkbox"
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-primary"
              />
              <span className="space-y-1">
                <span className="block text-xs font-bold uppercase tracking-widest text-white">
                  Subscribe to the newsletter
                </span>
                <span className={`block text-[10px] tracking-wider text-muted-foreground ${mono.className}`}>
                  Field reports, new properties and project updates. Unsubscribe anytime.
                </span>
              </span>
            </label>

            <TurnstileWidget ref={turnstileRef} action="sign-up" onToken={setCaptchaToken} />
          </>
        )}

        <Button
          type="submit"
          disabled={status === "loading"}
          className="w-full gap-2 uppercase tracking-widest text-xs font-bold"
        >
          {status === "loading" ? (
            <ButtonSpinner />
          ) : isSignUp ? (
            <UserPlus className="h-3.5 w-3.5" />
          ) : (
            <LogIn className="h-3.5 w-3.5" />
          )}
          {isSignUp ? "Create Account" : "Sign In"}
        </Button>

        {status === "error" && <AuthErrorBox>{errorMsg}</AuthErrorBox>}
      </form>

      <p
        className={`mt-6 text-[10px] uppercase tracking-[0.18em] text-muted-foreground ${mono.className}`}
      >
        {isSignUp ? "Already have an account? " : "No account yet? "}
        <Link
          href={isSignUp ? "/sign-in" : "/sign-up"}
          className="font-bold text-primary hover:underline"
        >
          {isSignUp ? "Sign in" : "Create one"}
        </Link>
      </p>
    </AuthShell>
  );
}
