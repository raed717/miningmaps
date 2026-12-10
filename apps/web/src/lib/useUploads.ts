"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MAX_DOCUMENTS, MAX_PHOTOS, fileProblem, type FileKind } from "@/lib/clientSpace";
import { compressPhoto } from "@/lib/compressPhoto";
import { apiFetch } from "@/lib/useClientSpace";

export type UploadItem = {
  key: string;
  name: string;
  /** Bytes after compression. */
  size: number;
  status: "preparing" | "uploading" | "ready" | "error";
  /** 0-100 while uploading. */
  progress: number;
  error?: string;
  /** Local preview of a photo. */
  preview?: string;
  /** submission_files.id once the server knows the file. */
  id?: string;
};

type Job = { file: File; xhr?: XMLHttpRequest; removed?: boolean; preview?: string; id?: string };

function putFile(url: string, contentType: string, body: Blob, job: Job, onProgress: (percent: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest(); // fetch() can't report upload progress
    job.xhr = xhr;
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", contentType);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`Upload refused (${xhr.status}). Please try again.`));
    xhr.onerror = () => reject(new Error("The connection dropped. Please try again."));
    xhr.onabort = () => reject(new Error("Cancelled"));
    xhr.send(body);
  });
}

/** Uploads files as soon as they are added; the form then sends only the ids. */
export function useUploads(kind: FileKind) {
  const max = kind === "photo" ? MAX_PHOTOS : MAX_DOCUMENTS;
  const [items, setItems] = useState<UploadItem[]>([]);
  const jobs = useRef(new Map<string, Job>());
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const counter = useRef(0);

  const patch = useCallback((key: string, change: Partial<UploadItem>) => {
    setItems((list) => list.map((it) => (it.key === key ? { ...it, ...change } : it)));
  }, []);

  const run = useCallback(
    async (key: string) => {
      const job = jobs.current.get(key);
      if (!job || job.removed) return;
      const fail = (e: unknown) => !job.removed && patch(key, { status: "error", error: (e as Error).message });
      let body: Blob = job.file;
      try {
        if (kind === "photo") {
          body = await compressPhoto(job.file);
          if (job.removed) return;
          job.preview ??= URL.createObjectURL(body);
        }
        const problem = fileProblem(kind, job.file.name, body.size);
        if (problem) throw new Error(problem);
      } catch (e) {
        return void fail(e);
      }
      patch(key, { status: "uploading", progress: 0, size: body.size, preview: job.preview });

      // Not awaited: the next photo is prepared while this one uploads.
      void (async () => {
        try {
          const created = await apiFetch<{ id: string; uploadUrl: string; contentType: string }>("/api/submissions/files", {
            method: "POST",
            body: JSON.stringify({ kind, name: job.file.name.slice(-200), size: body.size }),
          });
          job.id = created.id;
          if (job.removed) throw new Error("Cancelled");
          await putFile(created.uploadUrl, created.contentType, body, job, (progress) => patch(key, { progress }));
          await apiFetch(`/api/submissions/files/${created.id}`, { method: "PATCH" });
          if (job.removed) throw new Error("Cancelled");
          patch(key, { status: "ready", progress: 100, id: created.id });
        } catch (e) {
          if (job.id) apiFetch(`/api/submissions/files/${job.id}`, { method: "DELETE" }).catch(() => {});
          job.id = undefined;
          fail(e);
        }
      })();
    },
    [kind, patch]
  );

  /** One at a time: decoding several large photos at once can crash a phone's browser. */
  const enqueue = useCallback((key: string) => {
    queue.current = queue.current.then(() => run(key));
  }, [run]);

  /** Returns how many files didn't fit under the limit. */
  const add = useCallback(
    (files: File[]) => {
      const free = Math.max(0, max - Array.from(jobs.current.values()).filter((j) => !j.removed).length);
      const accepted = files.slice(0, free).map((file) => {
        const key = `${kind}-${++counter.current}`;
        jobs.current.set(key, { file });
        return { key, name: file.name, size: file.size, status: "preparing" as const, progress: 0 };
      });
      setItems((list) => [...list, ...accepted]);
      accepted.forEach((it) => enqueue(it.key));
      return files.length - accepted.length;
    },
    [enqueue, kind, max]
  );

  const remove = useCallback((key: string) => {
    const job = jobs.current.get(key);
    if (!job) return;
    job.removed = true;
    const uploading = job.xhr && job.xhr.readyState !== XMLHttpRequest.DONE;
    if (uploading) job.xhr!.abort(); // its error handler deletes the file on the server
    else if (job.id) apiFetch(`/api/submissions/files/${job.id}`, { method: "DELETE" }).catch(() => {});
    if (job.preview) URL.revokeObjectURL(job.preview);
    jobs.current.delete(key);
    setItems((list) => list.filter((it) => it.key !== key));
  }, []);

  const retry = useCallback(
    (key: string) => {
      patch(key, { status: "preparing", progress: 0, error: undefined });
      enqueue(key);
    },
    [enqueue, patch]
  );

  /** Removes every file, also on the server (the form was cancelled). */
  const clear = useCallback(() => Array.from(jobs.current.keys()).forEach(remove), [remove]);

  // Leaving the page: stop uploads and free previews. Files already uploaded are cleaned up by the server.
  useEffect(() => {
    const map = jobs.current;
    return () => {
      map.forEach((job) => {
        job.removed = true;
        job.xhr?.abort();
        if (job.preview) URL.revokeObjectURL(job.preview);
      });
      map.clear();
    };
  }, []);

  return {
    items,
    max,
    add,
    remove,
    retry,
    clear,
    ids: items.flatMap((it) => (it.status === "ready" && it.id ? [it.id] : [])),
    busy: items.some((it) => it.status === "preparing" || it.status === "uploading"),
    failed: items.some((it) => it.status === "error"),
  };
}

export type Uploads = ReturnType<typeof useUploads>;
