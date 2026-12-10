"use client";

import { useState, type DragEvent } from "react";
import { FileText, ImagePlus, RotateCcw, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { mono } from "@/lib/fonts";
import { DOCUMENT_TYPES, formatBytes, type FileKind } from "@/lib/clientSpace";
import type { UploadItem, Uploads } from "@/lib/useUploads";

const ACCEPT: Record<FileKind, string> = {
  photo: "image/jpeg,image/png,image/webp",
  document: Object.keys(DOCUMENT_TYPES)
    .map((e) => `.${e}`)
    .join(","),
};

/** Drop area plus the list of files; each file uploads as soon as it is added. */
export function FileUpload({
  kind,
  label,
  hint,
  uploads,
}: {
  kind: FileKind;
  label: string;
  hint: string;
  uploads: Uploads;
}) {
  const [over, setOver] = useState(false);
  const { items, max } = uploads;
  const full = items.length >= max;

  function add(files: FileList | null) {
    if (!files?.length) return;
    const skipped = uploads.add(Array.from(files));
    if (skipped) toast.error(`You can add up to ${max} ${kind === "photo" ? "photos" : "documents"}: ${skipped} not added.`);
  }

  function drop(e: DragEvent) {
    e.preventDefault();
    setOver(false);
    if (!full) add(e.dataTransfer.files);
  }

  return (
    <fieldset className="space-y-2">
      <legend className="mb-1.5 text-sm font-medium">
        {label}{" "}
        <span className={`text-[11px] text-muted-foreground ${mono.className}`}>
          {items.length}/{max}
        </span>
      </legend>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={drop}
        className={`flex flex-col items-center gap-2 border border-dashed px-5 py-6 text-center transition-colors has-[:focus-visible]:border-primary ${
          over && !full ? "border-primary bg-primary/10" : "border-border bg-background/60"
        } ${full ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:border-primary/60"}`}
      >
        {kind === "photo" ? <ImagePlus className="h-5 w-5 text-primary" /> : <Upload className="h-5 w-5 text-primary" />}
        <span className="text-xs font-bold uppercase tracking-widest text-white">
          {full ? `Maximum of ${max} reached` : "Drop files here or click to choose"}
        </span>
        <span className="text-[11px] leading-relaxed text-muted-foreground">{hint}</span>
        <input
          type="file"
          multiple
          disabled={full}
          accept={ACCEPT[kind]}
          aria-label={label}
          className="sr-only"
          onChange={(e) => {
            add(e.target.files);
            e.target.value = ""; // so the same file can be chosen again
          }}
        />
      </label>

      {items.length > 0 && (
        <ul aria-live="polite" className={kind === "photo" ? "grid grid-cols-2 gap-2 sm:grid-cols-3" : "space-y-2"}>
          {items.map((it) =>
            kind === "photo" ? (
              <PhotoTile key={it.key} it={it} uploads={uploads} />
            ) : (
              <li key={it.key} className="flex items-center gap-3 border border-border bg-background/60 px-3 py-2.5">
                <FileText className="h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm text-white">{it.name}</div>
                  <ItemStatus it={it} />
                </div>
                <ItemButtons it={it} uploads={uploads} />
              </li>
            )
          )}
        </ul>
      )}
    </fieldset>
  );
}

function PhotoTile({ it, uploads }: { it: UploadItem; uploads: Uploads }) {
  return (
    <li className="border border-border bg-background/60">
      <div className="relative aspect-[4/3] bg-black/40">
        {it.preview && (
          // eslint-disable-next-line @next/next/no-img-element -- local blob: preview
          <img src={it.preview} alt={it.name} className="h-full w-full object-cover" />
        )}
        <div className="absolute right-1 top-1 flex gap-1 bg-black/70 p-1">
          <ItemButtons it={it} uploads={uploads} />
        </div>
      </div>
      <div className="min-w-0 px-2.5 py-2">
        <div className="truncate text-xs text-white">{it.name}</div>
        <ItemStatus it={it} />
      </div>
    </li>
  );
}

function ItemStatus({ it }: { it: UploadItem }) {
  if (it.status === "error") return <p className="text-[11px] leading-snug text-red-300">{it.error}</p>;
  if (it.status === "ready") {
    return <p className={`text-[11px] text-emerald-300 ${mono.className}`}>Uploaded · {formatBytes(it.size)}</p>;
  }
  return (
    <div className="mt-1 space-y-1">
      <p className={`text-[11px] text-muted-foreground ${mono.className}`}>
        {it.status === "preparing" ? "Preparing..." : `Uploading ${it.progress}%`}
      </p>
      <div
        role="progressbar"
        aria-label={`Upload of ${it.name}`}
        aria-valuenow={it.progress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1 bg-border"
      >
        <div className="h-full bg-primary transition-[width]" style={{ width: `${it.progress}%` }} />
      </div>
    </div>
  );
}

function ItemButtons({ it, uploads }: { it: UploadItem; uploads: Uploads }) {
  const cls = "p-0.5 text-white/80 hover:text-primary";
  return (
    <>
      {it.status === "error" && (
        <button type="button" className={cls} onClick={() => uploads.retry(it.key)} aria-label={`Try ${it.name} again`}>
          <RotateCcw className="h-4 w-4" />
        </button>
      )}
      <button type="button" className={cls} onClick={() => uploads.remove(it.key)} aria-label={`Remove ${it.name}`}>
        <X className="h-4 w-4" />
      </button>
    </>
  );
}
