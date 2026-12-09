"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReviewStatus, Role } from "@/lib/clientSpace";
import { loadAuthClient, useAuthSession } from "@/lib/useAuthSession";

/** fetch() to our API as the signed-in user. Throws with the API's error message on failure. */
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const authClient = await loadAuthClient();
  const { data } = await authClient.getSession();
  const token = data?.session?.token;
  const res = await fetch(path, {
    ...init,
    headers: {
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(json.error ?? `Request failed (${res.status})`) as Error & {
      status?: number;
      details?: Record<string, string[]>;
    };
    err.status = res.status;
    err.details = json.details;
    throw err;
  }
  return json as T;
}

export type ProviderRequestSummary = {
  id: string;
  status: ReviewStatus;
  createdAt: string;
  reviewedAt: string | null;
  reviewNote: string | null;
};

export type Me = { role: Role; providerRequest: ProviderRequestSummary | null };

export type MeState =
  | { status: "loading" }
  | { status: "signed-out" }
  | { status: "ready"; me: Me; reload: () => void }
  | { status: "error"; message: string };

/** The signed-in user's role and provider application, from /api/me. */
export function useMe(): MeState {
  const session = useAuthSession();
  const [state, setState] = useState<MeState>({ status: "loading" });
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    if (session.status === "loading") return;
    if (session.status === "signed-out") {
      setState({ status: "signed-out" });
      return;
    }
    let cancelled = false;
    apiFetch<Me>("/api/me")
      .then((me) => !cancelled && setState({ status: "ready", me, reload }))
      .catch((e: Error) => !cancelled && setState({ status: "error", message: e.message }));
    return () => {
      cancelled = true;
    };
  }, [session.status, version, reload]);

  return state;
}
