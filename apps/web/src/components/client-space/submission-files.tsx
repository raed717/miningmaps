"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Star } from "lucide-react";
import { btnSecondary } from "@/components/client-space/ui";
import { fileCounts, formatBytes } from "@/lib/clientSpace";
import { mono } from "@/lib/fonts";
import { apiFetch } from "@/lib/useClientSpace";

type SubmissionFile = { id: string; kind: "photo" | "document"; name: string; size: number; url: string };

/**
 * The files uploaded with a submission, for the admin. They load on demand: every view downloads the
 * photos from storage, which counts towards the Neon transfer allowance.
 * While approving, `selected` holds the photos to publish; the first one is the card image.
 */
export function SubmissionFiles({
  submissionId,
  photoCount,
  documentCount,
  picking,
  selected,
  onSelect,
}: {
  submissionId: string;
  photoCount: number;
  documentCount: number;
  picking: boolean;
  selected: string[];
  onSelect: (ids: string[]) => void;
}) {
  const [files, setFiles] = useState<SubmissionFile[] | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  const load = useCallback(() => {
    setState("loading");
    apiFetch<{ files: SubmissionFile[] }>(`/api/admin/submissions/${submissionId}`)
      .then((r) => {
        setFiles(r.files);
        setState("idle");
        onSelect(r.files.filter((f) => f.kind === "photo").map((f) => f.id)); // all photos, until the admin changes it
      })
      .catch((e: Error) => {
        setError(e.message);
        setState("error");
      });
  }, [submissionId, onSelect]);

  useEffect(() => {
    if (picking && !files && state === "idle") load();
  }, [picking, files, state, load]);

  if (!photoCount && !documentCount) return null;

  const photos = files?.filter((f) => f.kind === "photo") ?? [];
  const documents = files?.filter((f) => f.kind === "document") ?? [];
  const toggle = (id: string) => onSelect(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);
  const makeCard = (id: string) => onSelect([id, ...selected.filter((s) => s !== id)]);

  return (
    <div className="mt-4 space-y-4 border-t border-border pt-4">
      <div className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>
        Uploaded files: {fileCounts(photoCount, documentCount)}
      </div>
      {!files && (
        <div className="space-y-2">
          <button type="button" className={btnSecondary} onClick={load} disabled={state === "loading"}>
            {state === "loading" ? "Loading..." : "Show files"}
          </button>
          {state === "error" && <p className="text-[11px] text-red-300">{error}</p>}
        </div>
      )}

      {picking && photos.length > 0 && (
        <p className="text-xs leading-relaxed text-muted-foreground">
          Ticked photos are copied to Cloudinary and shown on the listing. Press the star to choose the card image.
          Leave out photos that show a name, phone number or watermark.
        </p>
      )}
      {photos.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {photos.map((f) => {
            const on = selected.includes(f.id);
            const card = selected[0] === f.id;
            return (
              <li
                key={f.id}
                className={`border bg-background ${picking && card ? "border-primary" : "border-border"} ${picking && !on ? "opacity-50" : ""}`}
              >
                <a href={f.url} target="_blank" rel="noopener noreferrer" title="Open full size">
                  {/* eslint-disable-next-line @next/next/no-img-element -- private signed link */}
                  <img src={f.url} alt={f.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </a>
                <div className="space-y-1.5 px-2.5 py-2">
                  <div className="truncate text-[11px] text-muted-foreground" title={f.name}>
                    {f.name}
                  </div>
                  {picking && (
                    <div className="flex items-center justify-between gap-2 text-[11px] text-white">
                      <label className="flex cursor-pointer items-center gap-1.5">
                        <input type="checkbox" checked={on} onChange={() => toggle(f.id)} className="h-3.5 w-3.5 accent-primary" />
                        Publish
                      </label>
                      <button
                        type="button"
                        aria-pressed={card}
                        aria-label={`Use ${f.name} as card image`}
                        onClick={() => makeCard(f.id)}
                        className={`inline-flex items-center gap-1 ${card ? "text-primary" : "text-muted-foreground hover:text-white"}`}
                      >
                        <Star className={`h-3.5 w-3.5 ${card ? "fill-current" : ""}`} /> Card
                      </button>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {documents.length > 0 && (
        <ul className="space-y-1.5">
          {documents.map((f) => (
            <li key={f.id}>
              <a
                href={f.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-2 text-sm text-primary underline underline-offset-4"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{f.name}</span>
                <span className="shrink-0 text-[11px] text-muted-foreground">{formatBytes(f.size)}</span>
              </a>
            </li>
          ))}
          <li className="text-[11px] text-muted-foreground">Documents are private: they are never published.</li>
        </ul>
      )}
    </div>
  );
}
