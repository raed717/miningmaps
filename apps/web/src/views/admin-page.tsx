"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  ExternalLink,
  FileStack,
  Globe,
  LayoutDashboard,
  Search,
  ShieldCheck,
  UserPlus,
  UserRound,
  Users as UsersIcon,
  X,
} from "lucide-react";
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
  waitingFor,
} from "@/components/client-space/ui";
import {
  DashboardShell,
  FilterTabs,
  ViewHeader,
  useDashboardParams,
  type NavItem,
  type ShellLink,
} from "@/components/client-space/dashboard-shell";
import { CoreLog } from "@/components/client-space/core-log";
import { SubmissionFiles } from "@/components/client-space/submission-files";
import { PhotoLinks } from "@/components/client-space/photo-links";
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

const VIEWS = ["overview", "applications", "submissions", "users"] as const;
type View = (typeof VIEWS)[number];
type StatusFilter = ReviewStatus | "all";
type Params = ReturnType<typeof useDashboardParams<View>>;

const SHELL_LINKS: ShellLink[] = [
  { href: "/provider", label: "My properties", Icon: Briefcase },
  { href: "/account", label: "Account", Icon: UserRound },
  { href: "/projects", label: "View site", Icon: Globe },
];

export default function AdminPage() {
  const router = useRouter();
  const me = useMe();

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

  return <AdminConsole />;
}

/** Both review queues, loaded once (all statuses, newest 200 each) and shared by every section. */
function useAdminData() {
  const [applications, setApplications] = useState<Application[] | null>(null);
  const [submissions, setSubmissions] = useState<Submission[] | null>(null);

  const reload = useCallback(() => {
    apiFetch<{ requests: Application[] }>("/api/admin/provider-requests?status=all")
      .then((r) => setApplications(r.requests))
      .catch((e: Error) => toast.error(e.message));
    apiFetch<{ submissions: Submission[] }>("/api/admin/submissions?status=all")
      .then((r) => setSubmissions(r.submissions))
      .catch((e: Error) => toast.error(e.message));
  }, []);
  useEffect(reload, [reload]);

  return { applications, submissions, reload };
}

function AdminConsole() {
  const params = useDashboardParams(VIEWS, "overview");
  const { applications, submissions, reload } = useAdminData();
  const pendingApps = applications?.filter((a) => a.status === "pending").length;
  const pendingSubs = submissions?.filter((s) => s.status === "pending").length;

  const nav: NavItem<View>[] = [
    { view: "overview", label: "Overview", Icon: LayoutDashboard },
    { view: "applications", label: "Applications", Icon: UserPlus, count: pendingApps },
    { view: "submissions", label: "Submissions", Icon: FileStack, count: pendingSubs },
    { view: "users", label: "Users & roles", Icon: UsersIcon },
  ];

  return (
    <DashboardShell
      space="Admin console"
      roleLabel="Admin"
      nav={nav}
      active={params.view}
      hrefFor={(v) => params.href(v)}
      links={SHELL_LINKS}
    >
      {params.view === "overview" && <Overview applications={applications} submissions={submissions} params={params} />}
      {params.view === "applications" && <ApplicationsView items={applications} params={params} onChange={reload} />}
      {params.view === "submissions" && <SubmissionsView items={submissions} params={params} onChange={reload} />}
      {params.view === "users" && <UsersView />}
    </DashboardShell>
  );
}

// ---------------------------------------------------------------- shared pieces

function Detail({ label, children }: { label: string; children: ReactNode }) {
  if (children === null || children === undefined || children === "") return null;
  return (
    <div className="grid gap-1 py-1.5 text-sm sm:grid-cols-[9rem_1fr] sm:gap-3">
      <dt className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>{label}</dt>
      <dd className="min-w-0 whitespace-pre-wrap break-words text-white/90">{children}</dd>
    </div>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="border border-dashed border-border px-5 py-10 text-center text-sm text-muted-foreground">{children}</p>;
}

function Loading() {
  return <p className={`text-[11px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>Loading…</p>;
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

function statusCounts(items: { status: ReviewStatus }[]) {
  const c = { pending: 0, approved: 0, rejected: 0 };
  for (const i of items) c[i.status]++;
  return c;
}

function statusOptions(items: { status: ReviewStatus }[]) {
  const c = statusCounts(items);
  return [
    { key: "pending" as const, label: "Waiting", count: c.pending },
    { key: "approved" as const, label: "Approved", count: c.approved },
    { key: "rejected" as const, label: "Rejected", count: c.rejected },
    { key: "all" as const, label: "All", count: items.length },
  ];
}

/**
 * List on the left, the selected item on the right (from lg up). Below lg the list and the item
 * take turns: choosing a row opens it full width with a back button.
 */
function QueueLayout<T extends { id: string; status: ReviewStatus }>({
  items,
  params,
  noun,
  row,
  detail,
}: {
  items: T[];
  params: Params;
  noun: string;
  row: (item: T) => ReactNode;
  detail: (item: T) => ReactNode;
}) {
  const rawStatus = params.get("status");
  const status: StatusFilter = (["pending", "approved", "rejected", "all"] as const).includes(rawStatus as StatusFilter)
    ? (rawStatus as StatusFilter)
    : "pending";
  const filtered = status === "all" ? items : items.filter((i) => i.status === status);
  const selectedId = params.get("id");
  const selected = items.find((i) => i.id === selectedId) ?? null;
  const shown = selected ?? filtered[0] ?? null;

  function open(id: string) {
    params.set({ id });
    if (window.matchMedia("(max-width: 1023px)").matches) window.scrollTo({ top: 0 });
  }

  return (
    <>
      <FilterTabs
        label={`Filter ${noun}s by status`}
        options={statusOptions(items)}
        value={status}
        onChange={(k) => params.set({ status: k === "pending" ? null : k, id: null }, "replace")}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
        <div
          className={`${selected ? "hidden lg:block" : ""} lg:sticky lg:top-[calc(4rem+1px+1.5rem)] lg:max-h-[calc(100svh-4rem-1px-3rem)] lg:overflow-y-auto`}
        >
          {filtered.length === 0 ? (
            <Empty>{status === "pending" ? `Nothing is waiting. New ${noun}s show up here.` : `No ${status === "all" ? "" : `${status} `}${noun}s.`}</Empty>
          ) : (
            <ul className="grid grid-cols-1 gap-px border border-border bg-border">
              {filtered.map((item) => {
                const on = shown?.id === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => open(item.id)}
                      aria-current={on ? "true" : undefined}
                      className={`relative block w-full px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-primary ${
                        on ? "bg-primary/10" : "bg-background hover:bg-card"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`absolute inset-y-0 left-0 w-[3px] ${on ? "bg-primary shadow-[0_0_10px_color-mix(in_oklab,var(--primary)_60%,transparent)]" : ""}`}
                      />
                      {row(item)}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className={selected ? "" : "hidden lg:block"}>
          {selected && (
            <button
              type="button"
              onClick={() => params.set({ id: null })}
              className={`mb-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground hover:text-white lg:hidden ${mono.className}`}
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All {noun}s
            </button>
          )}
          {shown ? detail(shown) : filtered.length > 0 && <Empty>Choose a {noun} to see it here.</Empty>}
        </div>
      </div>
    </>
  );
}

function RowMeta({ children }: { children: ReactNode }) {
  return <div className={`mt-1 truncate text-[10px] uppercase tracking-[0.14em] text-muted-foreground ${mono.className}`}>{children}</div>;
}

// ---------------------------------------------------------------- overview

type UserRow = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  role: Role;
  region: string | null;
  submissions: number;
};

function Overview({
  applications,
  submissions,
  params,
}: {
  applications: Application[] | null;
  submissions: Submission[] | null;
  params: Params;
}) {
  const [users, setUsers] = useState<UserRow[] | null>(null);
  useEffect(() => {
    apiFetch<{ users: UserRow[] }>("/api/admin/users?q=")
      .then((r) => setUsers(r.users))
      .catch((e: Error) => toast.error(e.message));
  }, []);

  const published = submissions?.filter((s) => s.projectId) ?? [];

  return (
    <>
      <ViewHeader
        eyebrow="Admin console"
        title="Overview"
        description="What is waiting for your review, oldest first, and who has an account."
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <QueuePanel
          title="Provider applications"
          Icon={UserPlus}
          items={applications}
          openHref={(id) => params.href("applications", id ? { id } : {})}
          rowTitle={(a) => a.name}
          rowMeta={(a) => `${PROVIDER_TYPES[a.providerType]} · ${a.country}`}
        />
        <QueuePanel
          title="Property submissions"
          Icon={FileStack}
          items={submissions}
          openHref={(id) => params.href("submissions", id ? { id } : {})}
          rowTitle={(s) => s.title}
          rowMeta={(s) => `${s.providerName} · ${formatPrice(s.askingPrice, s.currency)}`}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Panel>
          <PanelHead title="Accounts" Icon={UsersIcon} href={params.href("users")} linkLabel="Users & roles" />
          {users === null ? (
            <Loading />
          ) : (
            <>
              <CoreLog
                label="Accounts by role"
                segments={[
                  { label: "Clients", value: users.filter((u) => u.role === "client").length, tone: "muted" },
                  { label: "Providers", value: users.filter((u) => u.role === "provider").length, tone: "secondary" },
                  { label: "Admins", value: users.filter((u) => u.role === "admin").length, tone: "primary" },
                ]}
              />
              <h3 className={`mb-2 mt-6 text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>Newest accounts</h3>
              <ul className="divide-y divide-border border-y border-border">
                {[...users]
                  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
                  .slice(0, 4)
                  .map((u) => (
                    <li key={u.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                      <span className="min-w-0">
                        <span className="block truncate font-bold text-white">{u.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{u.email}</span>
                      </span>
                      <span className={`shrink-0 text-[10px] uppercase tracking-[0.16em] text-muted-foreground ${mono.className}`}>
                        {u.role} · {formatDate(u.createdAt)}
                      </span>
                    </li>
                  ))}
              </ul>
            </>
          )}
        </Panel>

        <Panel>
          <PanelHead title="Published from submissions" Icon={Globe} />
          {submissions === null ? (
            <Loading />
          ) : published.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No listing has been published from a submission yet. Approving a submission publishes it here.
            </p>
          ) : (
            <ul className="divide-y divide-border border-y border-border">
              {published.slice(0, 6).map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span className="min-w-0 truncate text-white">{s.title}</span>
                  <Link
                    href={`/projects/${s.projectId}`}
                    className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary ${mono.className}`}
                  >
                    {s.projectId} <ExternalLink className="h-3 w-3" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}

function PanelHead({
  title,
  Icon,
  href,
  linkLabel,
}: {
  title: string;
  Icon: typeof UserPlus;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white ${mono.className}`}>
        <Icon className="h-4 w-4 text-primary" /> {title}
      </h2>
      {href && (
        <Link
          href={href}
          scroll={false}
          className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground hover:text-primary ${mono.className}`}
        >
          {linkLabel ?? "Open"} <ArrowRight className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
}

function QueuePanel<T extends { id: string; status: ReviewStatus; createdAt: string }>({
  title,
  Icon,
  items,
  openHref,
  rowTitle,
  rowMeta,
}: {
  title: string;
  Icon: typeof UserPlus;
  items: T[] | null;
  openHref: (id?: string) => string;
  rowTitle: (item: T) => string;
  rowMeta: (item: T) => string;
}) {
  if (items === null) {
    return (
      <Panel>
        <PanelHead title={title} Icon={Icon} />
        <Loading />
      </Panel>
    );
  }
  const c = statusCounts(items);
  const waiting = items.filter((i) => i.status === "pending").sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  return (
    <Panel>
      <PanelHead title={title} Icon={Icon} href={openHref()} linkLabel="Open queue" />
      <div className="mb-5 flex items-baseline gap-3">
        <span className={`text-4xl font-bold tabular-nums leading-none ${waiting.length ? "text-primary" : "text-white/30"} ${mono.className}`}>
          {String(waiting.length).padStart(2, "0")}
        </span>
        <span className="text-sm text-muted-foreground">
          {waiting.length === 0
            ? "waiting. The queue is clear."
            : `waiting · oldest for ${waitingFor(waiting[0].createdAt)}`}
        </span>
      </div>
      <CoreLog
        label={`${title} by status`}
        segments={[
          { label: "Waiting", value: c.pending, tone: "primary" },
          { label: "Approved", value: c.approved, tone: "secondary" },
          { label: "Rejected", value: c.rejected, tone: "danger" },
        ]}
      />
      {waiting.length > 0 && (
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {waiting.slice(0, 4).map((i) => (
            <li key={i.id}>
              <Link
                href={openHref(i.id)}
                scroll={false}
                className="group flex items-center justify-between gap-3 py-2.5 focus-visible:bg-white/5 focus-visible:outline-none"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-white group-hover:text-primary">{rowTitle(i)}</span>
                  <span className="block truncate text-xs text-muted-foreground">{rowMeta(i)}</span>
                </span>
                <span className={`shrink-0 text-[10px] uppercase tracking-[0.16em] text-muted-foreground ${mono.className}`}>
                  {waitingFor(i.createdAt)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Panel>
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

function ApplicationsView({ items, params, onChange }: { items: Application[] | null; params: Params; onChange: () => void }) {
  return (
    <>
      <ViewHeader
        eyebrow="Review"
        title="Provider applications"
        description="People asking to list properties on MiningMaps. Approving an application makes that person a provider, so they can submit properties."
      />
      {items === null ? (
        <Loading />
      ) : (
        <QueueLayout
          items={items}
          params={params}
          noun="application"
          row={(a) => (
            <>
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 truncate text-sm font-bold text-white">{a.name}</span>
                <StatusBadge status={a.status} />
              </div>
              <RowMeta>
                {PROVIDER_TYPES[a.providerType]} · {a.country} · {formatDate(a.createdAt)}
              </RowMeta>
            </>
          )}
          detail={(a) => <ApplicationDetail key={a.id} a={a} onChange={onChange} />}
        />
      )}
    </>
  );
}

function ApplicationDetail({ a, onChange }: { a: Application; onChange: () => void }) {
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
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-border pb-5">
        <div className="min-w-0">
          <h2 className="text-xl font-black uppercase tracking-tight text-white">{a.name}</h2>
          <div className="text-xs text-muted-foreground">{a.email}</div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>
            Applied {formatDate(a.createdAt)}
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

function SubmissionsView({ items, params, onChange }: { items: Submission[] | null; params: Params; onChange: () => void }) {
  return (
    <>
      <ViewHeader
        eyebrow="Review"
        title="Property submissions"
        description="Properties sent by providers. Approving one publishes it as a listing; the provider and the commission stay private."
      />
      {items === null ? (
        <Loading />
      ) : (
        <QueueLayout
          items={items}
          params={params}
          noun="submission"
          row={(s) => (
            <>
              <div className="flex items-start justify-between gap-3">
                <span className="line-clamp-2 min-w-0 text-sm font-bold text-white">{s.title}</span>
                <StatusBadge status={s.status} />
              </div>
              <RowMeta>
                {s.providerName} · {formatPrice(s.askingPrice, s.currency)} · {formatDate(s.createdAt)}
              </RowMeta>
            </>
          )}
          detail={(s) => <SubmissionDetail key={s.id} s={s} onChange={onChange} />}
        />
      )}
    </>
  );
}

function SubmissionDetail({ s, onChange }: { s: Submission; onChange: () => void }) {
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
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-border pb-5">
        <div className="min-w-0">
          <h2 className="text-xl font-black uppercase leading-tight tracking-tight text-white">{s.title}</h2>
          <div className="mt-1 text-xs text-muted-foreground">
            by {s.providerName} · {s.providerEmail}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>
            Sent {formatDate(s.createdAt)}
          </span>
          <StatusBadge status={s.status} />
        </div>
      </div>

      <div className="mb-5 grid gap-px border border-border bg-border sm:grid-cols-3">
        {[
          ["Asking price", formatPrice(s.askingPrice, s.currency)],
          ["Commission offered", formatCommission(s, s.currency)],
          ["Our share if sold", formatPrice(commissionShare(s, s.askingPrice), s.currency)],
        ].map(([k, v]) => (
          <div key={k} className="bg-background px-4 py-3">
            <div className={`text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>{k}</div>
            <div className={`mt-1 text-lg font-bold tabular-nums text-primary ${mono.className}`}>{v}</div>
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

      {s.photoLinks && (
        <PhotoLinks
          text={s.photoLinks}
          picking={s.status === "pending" && mode === "approve" && photoIds.length === 0}
          cardImage={image}
          onUseAsCard={setImage}
        />
      )}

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
              hint="No uploaded photo is chosen: press Card on one of the photo links above, or copy an image to Cloudinary and paste its address; res.cloudinary.com/dfytfu2jq/… only."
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

type RoleFilter = Role | "all";

function UsersView() {
  const [q, setQ] = useState("");
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [items, setItems] = useState<UserRow[] | null>(null);

  const load = useCallback(() => {
    apiFetch<{ users: UserRow[] }>(`/api/admin/users?q=${encodeURIComponent(query)}`)
      .then((r) => setItems(r.users))
      .catch((e: Error) => toast.error(e.message));
  }, [query]);
  useEffect(load, [load]);

  const shown = useMemo(
    () => (items ?? []).filter((u) => roleFilter === "all" || u.role === roleFilter),
    [items, roleFilter]
  );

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

  const count = (r: Role) => (items ?? []).filter((u) => u.role === r).length;

  return (
    <>
      <ViewHeader
        eyebrow="Accounts"
        title="Users & roles"
        description="Everyone with an account. Change a role here; you can't change your own."
        actions={
          <form
            className="flex w-full max-w-sm gap-2 sm:w-80"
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
        }
      />
      <FilterTabs<RoleFilter>
        label="Filter users by role"
        value={roleFilter}
        onChange={setRoleFilter}
        options={[
          { key: "all", label: "All", count: items?.length },
          { key: "client", label: "Clients", count: items ? count("client") : undefined },
          { key: "provider", label: "Providers", count: items ? count("provider") : undefined },
          { key: "admin", label: "Admins", count: items ? count("admin") : undefined },
        ]}
      />
      {items === null ? (
        <Loading />
      ) : shown.length === 0 ? (
        <Empty>No accounts found.</Empty>
      ) : (
        <div className="overflow-x-auto border border-border bg-background">
          <table className="w-full min-w-[40rem] text-sm">
            <thead>
              <tr className={`bg-card text-left text-[10px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>
                <th className="px-4 py-3 font-bold">Account</th>
                <th className="px-4 py-3 font-bold">Region</th>
                <th className="px-4 py-3 font-bold">Joined</th>
                <th className="px-4 py-3 text-right font-bold">Submissions</th>
                <th className="px-4 py-3 font-bold">Role</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((u) => (
                <tr key={u.id} className="border-t border-border transition-colors hover:bg-card/60">
                  <td className="px-4 py-3">
                    <div className="font-bold text-white">{u.name}</div>
                    <div className="text-xs text-muted-foreground">{u.email}</div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{u.region ?? "—"}</td>
                  <td className={`px-4 py-3 text-xs text-muted-foreground ${mono.className}`}>{formatDate(u.createdAt)}</td>
                  <td className={`px-4 py-3 text-right tabular-nums text-muted-foreground ${mono.className}`}>{u.submissions}</td>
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
    </>
  );
}
