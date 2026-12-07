import { Lock, Mail } from "lucide-react";
import { mono } from "@/lib/fonts";
import type { ProjectsPageTranslation } from "@/lib/i18n/types";

type Labels = ProjectsPageTranslation["detail"]["documentRequest"];

/**
 * A "DocumentRequest" section: a confidential document that is never on the site, available on
 * request by email. The button opens a pre-filled email to the project's contact address.
 */
export function DocumentRequest({
  title,
  content,
  email,
  projectUrl,
  labels,
}: {
  title: string;
  content?: string;
  /** Where requests go: the project's contact email. */
  email: string;
  /** Link to this project, added to the email body. */
  projectUrl: string;
  labels: Labels;
}) {
  const mailto =
    `mailto:${email}` +
    `?subject=${encodeURIComponent(labels.emailSubject.replace("{title}", title))}` +
    `&body=${encodeURIComponent(`${labels.emailBody.replace("{title}", title)}\n\n${projectUrl}\n\n`)}`;

  return (
    <div className="relative z-10 overflow-hidden rounded-xl border border-primary/40 bg-card">
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
          <Lock className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1 space-y-3">
          <span
            className={`inline-block bg-primary px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-black ${mono.className}`}
          >
            {labels.badge}
          </span>
          <p className="text-lg font-semibold text-foreground break-words">{title}</p>
          {content && <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{content}</p>}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
            <a
              href={mailto}
              className={`inline-flex items-center gap-2 bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-black transition-opacity hover:opacity-90 ${mono.className}`}
            >
              <Mail className="h-4 w-4" />
              {labels.request}
            </a>
            <a href={`mailto:${email}`} className="text-sm text-muted-foreground break-all hover:text-primary">
              {email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
