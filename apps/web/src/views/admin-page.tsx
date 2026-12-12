"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ExternalLink, Search, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";
import Loader from "@/components/loader";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Field,
  Panel,
  PageShell,
  StatusBadge,
  btnDanger,
  btnPrimary,
  btnSecondary,
  formatDate,
} from "@/components/client-space/ui";
import { SubmissionFiles } from "@/components/client-space/submission-files";
import {
  LISTING_TYPES,
  PROVIDER_TYPES,
  ROLES,
  SUBMISSION_CATEGORIES,
  commissionShare,
  formatCommission,
  formatPrice,
  type ListingType,
  type ProviderType,
  type ReviewStatus,
  type Role,
  type SubmissionCategory,
} from "@/lib/clientSpace";
import { suggestSummary } from "@/lib/submissionToProject";
import { mono } from "@/lib/fonts";
import { apiFetch, useMe } from "@/lib/useClientSpace";

type Tab = "applications" | "properties" | "users";
type StatusFilter = ReviewStatus | "all";

export default function AdminPage() {
  const router = useRouter();
  const me = useMe();
  const [tab, setTab] = useState<Tab>("applications");

  useEffect(() => {
    if (me.status === "signed-out") router.replace("/sign-in");
  }, [me.status, router]);

  if (me.status === "loading" || me.status === "signed-out") return <Loader message="Loading..." />;

  if (me.status === "error" || me.me.role !== "admin") {
    return (
      <PageShell kicker="RESTRICTED" icon={<ShieldCheck className="h-4 w-4" />} title="Admin" accent="Only">
        <Panel>
          <p className="text-sm text-muted-foreground">This page is for administrators.</p>
        </Panel>
      </PageShell>
    );
  }

  const tabs: [Tab, string][] = [
    ["applications", "Provider applications"],
    ["properties", "Property submissions"],
    ["users", "Users & roles"],
  ];

  return (
    <PageShell kicker="ADMIN_CONSOLE" icon={<ShieldCheck className="h-4 w-4" />} title="Admin" accent="Review" wide>
      <div className="mb-8 flex flex-wrap gap-px border border-border bg-border">
        {tabs.map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`flex-1 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-colors ${
              tab === k ? "bg-primary text-black" : "bg-background text-muted-foreground hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "applications" && <Applications />}
      {tab === "properties" && <Properties />}
      {tab === "users" && <Users />}
    </PageShell>
  );
}

function StatusSelect({ value, onChange }: { value: StatusFilter; onChange: (v: StatusFilter) => void }) {
  return (
    <Select value={value} onChange={(e) => onChange(e.target.value as StatusFilter)} className="w-48" aria-label="Status">
      <option value="pending">Pending</option>
      <option value="approved">Approved</option>
      <option value="rejected">Rejected</option>
      <option value="all">All</option>
    </Select>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  if (children === null || children === undefined || children === "") return null;
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-3 py-1.5 text-sm">
      <dt className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>{label}</dt>
      <dd className="min-w-0 whitespace-pre-wrap break-words text-white/90">{children}</dd>
    </div>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="border border-dashed border-border px-5 py-8 text-center text-sm text-muted-foreground">{children}</p>;
}

/** Splits free-text links into clickable lines. */
function Links({ text }: { text: string | null }) {
  if (!text) return null;
  return (
    <>
      {text.split(/\s+/).filter(Boolean).map((t, i) =>
        /^https?:\/\//.test(t) ? (
          <a key={i} href={t} target="_blank" rel="noopener noreferrer" className="block truncate text-primary underline underline-offset-4">
            {t}
          </a>
        ) : (
          <span key={i}>{t} </span>
        )
      )}
    </>
  );
}

// ---------------------------------------------------------------- applications

type Application = {
  id: string;
  status: ReviewStatus;
  providerType: ProviderType;
  listingTypes: ListingType[];
  company: string | null;
  website: string | null;
  phone: string | null;
  country: string;
  motivation: string;
  listingsDescription: string;
  createdAt: string;
  reviewedAt: string | null;
  reviewNote: string | null;
  name: string;
  email: string;
  region: string | null;
  reviewedBy: string | null;
  currentRole: Role;
};

function Applications() {
  const [status, setStatus] = useState<StatusFilter>("pending");
  const [items, setItems] = useState<Application[] | null>(null);

  const load = useCallback(() => {
    setItems(null);
    apiFetch<{ requests: Application[] }>(`/api/admin/provider-requests?status=${status}`)
      .then((r) => setItems(r.requests))
      .catch((e: Error) => toast.error(e.message));
  }, [status]);
  useEffect(load, [load]);

  return (
    <div className="space-y-4">
      <StatusSelect value={status} onChange={setStatus} />
      {items === null ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : items.length === 0 ? (
        <Empty>No {status === "all" ? "" : status} applications.</Empty>
      ) : (
        items.map((a) => <ApplicationCard key={a.id} a={a} onChange={load} />)
      )}
    </div>
  );
}

function ApplicationCard({ a, onChange }: { a: Application; onChange: () => void }) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  async function act(action: "approve" | "reject") {
    setBusy(true);
    try {
      await apiFetch(`/api/admin/provider-requests/${a.id}`, {
        method: "PATCH",
        body: JSON.stringify({ action, note }),
      });
      toast.success(action === "approve" ? `${a.name} is now a provider` : "Application rejected");
      onChange();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-base font-bold text-white">{a.name}</div>
          <div className="text-xs text-muted-foreground">{a.email}</div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>
            {formatDate(a.createdAt)}
          </span>
          <StatusBadge status={a.status} />
        </div>
      </div>
      <dl>
        <Detail label="Type">{PROVIDER_TYPES[a.providerType]}</Detail>
        <Detail label="Wants to list">{a.listingTypes.map((t) => LISTING_TYPES[t]).join(", ")}</Detail>
        <Detail label="Company">{a.company}</Detail>
        <Detail label="Country">{a.country}</Detail>
        <Detail label="Region (profile)">{a.region}</Detail>
        <Detail label="Phone">{a.phone}</Detail>
        <Detail label="Website">{a.website && <Links text={a.website} />}</Detail>
        <Detail label="Why">{a.motivation}</Detail>
        <Detail label="Would list">{a.listingsDescription}</Detail>
        <Detail label="Current role">{a.currentRole}</Detail>
        {a.status !== "pending" && (
          <>
            <Detail label="Reviewed">{`${formatDate(a.reviewedAt)}${a.reviewedBy ? ` by ${a.reviewedBy}` : ""}`}</Detail>
            <Detail label="Note">{a.reviewNote}</Detail>
          </>
        )}
      </dl>
      {a.status === "pending" && (
        <div className="mt-5 space-y-3 border-t border-border pt-5">
          <Field id={`note-${a.id}`} label="Note to the applicant (optional; shown if rejected)">
            <Textarea id={`note-${a.id}`} rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
          <div className="flex flex-wrap gap-3">
            <button type="button" className={btnPrimary} disabled={busy} onClick={() => act("approve")}>
              <Check className="h-4 w-4" /> Approve as provider
            </button>
            <button type="button" className={btnDanger} disabled={busy} onClick={() => act("reject")}>
              <X className="h-4 w-4" /> Reject
            </button>
          </div>
        </div>
      )}
    </Panel>
  );
}

// ---------------------------------------------------------------- property submissions

type Submission = {
  id: string;
  status: ReviewStatus;
  title: string;
  category: SubmissionCategory;
  commodities: string[];
  location: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
  claimNumbers: string | null;
  area: string | null;
  description: string;
  askingPrice: string;
  currency: string;
  commissionPercent: string | null;
  commissionType: string;
  commissionAmount: string | null;
  otherCommodities: string | null;
  photoLinks: string | null;
  documentLinks: string | null;
  photoCount: number;
  documentCount: number;
  createdAt: string;
  reviewedAt: string | null;
  reviewNote: string | null;
  projectId: string | null;
  providerName: string;
  providerEmail: string;
  reviewedBy: string | null;
};

function Properties() {
  const [status, setStatus] = useState<StatusFilter>("pending");
  const [items, setItems] = useState<Submission[] | null>(null);

  const load = useCallback(() => {
    setItems(null);
    apiFetch<{ submissions: Submission[] }>(`/api/admin/submissions?status=${status}`)
      .then((r) => setItems(r.submissions))
      .catch((e: Error) => toast.error(e.message));
  }, [status]);
  useEffect(load, [load]);

  return (
    <div className="space-y-4">
      <StatusSelect value={status} onChange={setStatus} />
      {items === null ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : items.length === 0 ? (
        <Empty>No {status === "all" ? "" : status} submissions.</Empty>
      ) : (
        items.map((s) => <SubmissionCard key={s.id} s={s} onChange={load} />)
      )}
    </div>
  );
}

function SubmissionCard({ s, onChange }: { s: Submission; onChange: () => void }) {
  const [mode, setMode] = useState<"view" | "approve" | "reject">("view");
  const [projectId, setProjectId] = useState("");
  const [prefix, setPrefix] = useState("");
  const [title, setTitle] = useState(s.title);
  const [summary, setSummary] = useState(() => suggestSummary(s.description));
  const [image, setImage] = useState("");
  const [photoIds, setPhotoIds] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  async function suggestId() {
    try {
      const r = await apiFetch<{ id: string }>(`/api/admin/next-project-id?prefix=${encodeURIComponent(prefix)}`);
      setProjectId(r.id);
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  async function send(body: object, done: string) {
    setBusy(true);
    try {
      await apiFetch(`/api/admin/submissions/${s.id}`, { method: "PATCH", body: JSON.stringify(body) });
      toast.success(done);
      onChange();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-base font-bold text-white">{s.title}</div>
          <div className="text-xs text-muted-foreground">
            by {s.providerName} · {s.providerEmail}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>
            {formatDate(s.createdAt)}
          </span>
          <StatusBadge status={s.status} />
        </div>
      </div>

      <div className="mb-4 grid gap-px border border-border bg-border sm:grid-cols-3">
        {[
          ["Asking price", formatPrice(s.askingPrice, s.currency)],
          ["Commission offered", formatCommission(s, s.currency)],
          ["Our share if sold", formatPrice(commissionShare(s, s.askingPrice), s.currency)],
        ].map(([k, v]) => (
          <div key={k} className="bg-background px-4 py-3">
            <div className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>{k}</div>
            <div className="mt-1 text-lg font-bold text-primary">{v}</div>
          </div>
        ))}
      </div>

      <dl>
        <Detail label="Type">{SUBMISSION_CATEGORIES[s.category]}</Detail>
        <Detail label="Commodities">{s.commodities.join(", ")}</Detail>
        <Detail label="Other commodities">{s.otherCommodities}</Detail>
        <Detail label="Location">{`${s.location}, ${s.country}`}</Detail>
        <Detail label="Coordinates">{s.latitude !== null && s.longitude !== null ? `${s.latitude}, ${s.longitude}` : null}</Detail>
        <Detail label="Claims">{s.claimNumbers}</Detail>
        <Detail label="Size">{s.area}</Detail>
        <Detail label="Description">{s.description}</Detail>
        <Detail label="Photo links">{s.photoLinks && <Links text={s.photoLinks} />}</Detail>
        <Detail label="File links">{s.documentLinks && <Links text={s.documentLinks} />}</Detail>
        {s.status !== "pending" && (
          <>
            <Detail label="Reviewed">{`${formatDate(s.reviewedAt)}${s.reviewedBy ? ` by ${s.reviewedBy}` : ""}`}</Detail>
            <Detail label="Note">{s.reviewNote}</Detail>
            <Detail label="Listing">
              {s.projectId && (
                <Link href={`/projects/${s.projectId}`} className="inline-flex items-center gap-1 text-primary">
                  {s.projectId} <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              )}
            </Detail>
          </>
        )}
      </dl>

      <SubmissionFiles
        submissionId={s.id}
        photoCount={s.photoCount}
        documentCount={s.documentCount}
        picking={s.status === "pending" && mode === "approve"}
        selected={photoIds}
        onSelect={setPhotoIds}
      />

      {s.status === "pending" && mode === "view" && (
        <div className="mt-5 flex flex-wrap gap-3 border-t border-border pt-5">
          <button type="button" className={btnPrimary} onClick={() => setMode("approve")}>
            <Check className="h-4 w-4" /> Approve & publish…
          </button>
          <button type="button" className={btnDanger} onClick={() => setMode("reject")}>
            <X className="h-4 w-4" /> Reject…
          </button>
        </div>
      )}

      {s.status === "pending" && mode === "approve" && (
        <div className="mt-5 space-y-4 border-t border-border pt-5">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Publishing creates the listing (for sale, English only) from the description. The provider and the
            commission are stored privately. Check the text has no contact details before publishing.
          </p>
          <div className="grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
            <Field id={`pid-${s.id}`} label="Project id *" hint="Region prefix and number, e.g. nv-002">
              <Input id={`pid-${s.id}`} value={projectId} onChange={(e) => setProjectId(e.target.value)} placeholder="nv-002" />
            </Field>
            <Field id={`pfx-${s.id}`} label="Prefix">
              <Input id={`pfx-${s.id}`} value={prefix} onChange={(e) => setPrefix(e.target.value)} placeholder="nv" className="w-24" />
            </Field>
            <button type="button" className={btnSecondary} onClick={suggestId} disabled={!prefix}>
              Next free id
            </button>
          </div>
          <Field id={`title-${s.id}`} label="Public title *">
            <Input id={`title-${s.id}`} value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field id={`sum-${s.id}`} label="Card summary *" hint="2-3 sentences shown on cards and in search results.">
            <Textarea id={`sum-${s.id}`} rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} />
          </Field>
          {photoIds.length > 0 ? (
            <p className="text-xs text-muted-foreground">
              {photoIds.length === 1 ? "1 photo" : `${photoIds.length} photos`} will be published (chosen above).
            </p>
          ) : (
            <Field
              id={`img-${s.id}`}
              label="Card image URL *"
              hint="No uploaded photo is chosen, so copy an image to Cloudinary first and paste its address; res.cloudinary.com/dfytfu2jq/… only."
            >
              <Input id={`img-${s.id}`} value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://res.cloudinary.com/dfytfu2jq/image/upload/…" />
            </Field>
          )}
          <Field id={`anote-${s.id}`} label="Note to the provider (optional)">
            <Textarea id={`anote-${s.id}`} rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className={btnPrimary}
              disabled={busy || !projectId || !title || !summary || (!photoIds.length && !image)}
              onClick={() => send({ action: "approve", projectId, title, summary, photoIds, image: image || undefined, note }, `Published as ${projectId}`)}
            >
              <Check className="h-4 w-4" /> {busy ? "Publishing..." : "Publish listing"}
            </button>
            <button type="button" className={btnSecondary} onClick={() => setMode("view")}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {s.status === "pending" && mode === "reject" && (
        <div className="mt-5 space-y-4 border-t border-border pt-5">
          <Field id={`rnote-${s.id}`} label="Reason, shown to the provider *">
            <Textarea id={`rnote-${s.id}`} rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className={btnDanger}
              disabled={busy || !note.trim()}
              onClick={() => send({ action: "reject", note }, "Submission rejected")}
            >
              <X className="h-4 w-4" /> Reject submission
            </button>
            <button type="button" className={btnSecondary} onClick={() => setMode("view")}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </Panel>
  );
}

// ---------------------------------------------------------------- users

type UserRow = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  role: Role;
  region: string | null;
  submissions: number;
};

function Users() {
  const [q, setQ] = useState("");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<UserRow[] | null>(null);

  const load = useCallback(() => {
    apiFetch<{ users: UserRow[] }>(`/api/admin/users?q=${encodeURIComponent(query)}`)
      .then((r) => setItems(r.users))
      .catch((e: Error) => toast.error(e.message));
  }, [query]);
  useEffect(load, [load]);

  async function setRole(u: UserRow, role: Role) {
    if (role === u.role) return;
    if (role === "admin" && !window.confirm(`Make ${u.email} an admin? Admins can approve providers and publish listings.`)) return;
    try {
      await apiFetch(`/api/admin/users/${u.id}`, { method: "PATCH", body: JSON.stringify({ role }) });
      toast.success(`${u.email} is now ${role}`);
      load();
    } catch (e) {
      toast.error((e as Error).message);
      load();
    }
  }

  return (
    <div className="space-y-4">
      <form
        className="flex max-w-md gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          setQuery(q);
        }}
      >
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email" aria-label="Search users" />
        <button type="submit" className={btnSecondary} aria-label="Search">
          <Search className="h-4 w-4" />
        </button>
      </form>
      {items === null ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : items.length === 0 ? (
        <Empty>No accounts found.</Empty>
      ) : (
        <div className="overflow-x-auto border border-border">
          <table className="w-full min-w-[40rem] text-sm">
            <thead>
              <tr className={`bg-card text-left text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>
                <th className="px-4 py-3">Account</th>
                <th className="px-4 py-3">Region</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Submissions</th>
                <th className="px-4 py-3">Role</th>
              </tr>
            </thead>
            <tbody>
              {items.map((u) => (
                <tr key={u.id} className="border-t border-border">
                  <td className="px-4 py-3">
                    <div className="font-bold text-white">{u.name}</div>
                    <div className="text-xs text-muted-foreground">{u.email}</div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{u.region ?? "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">{formatDate(u.createdAt)}</td>
                  <td className="px-4 py-3 text-muted-foreground">{u.submissions}</td>
                  <td className="px-4 py-3">
                    <Select value={u.role} onChange={(e) => setRole(u, e.target.value as Role)} className="w-32" aria-label={`Role of ${u.email}`}>
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
