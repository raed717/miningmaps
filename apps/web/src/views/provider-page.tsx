"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  Clock,
  ExternalLink,
  FileStack,
  Globe,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Send,
  ShieldCheck,
  UserRound,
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
  btnPrimary,
  btnSecondary,
  fieldErrors,
  formatDate,
} from "@/components/client-space/ui";
import {
  DashboardShell,
  ViewHeader,
  useDashboardParams,
  type NavItem,
  type ShellLink,
} from "@/components/client-space/dashboard-shell";
import { CoreLog } from "@/components/client-space/core-log";
import {
  COMMISSION_SUGGESTIONS,
  COMMISSION_TYPES,
  CURRENCIES,
  FORM_COMMODITY_ORDER,
  LISTING_TYPES,
  LOW_PRICE_LIMIT,
  LOW_PRICE_MAX_REFUSED_PERCENT,
  PROVIDER_TYPES,
  SUBMISSION_CATEGORIES,
  fileCounts,
  formatCommission,
  formatPrice,
  percentRefusedForPrice,
  type CommissionType,
  type ReviewStatus,
} from "@/lib/clientSpace";
import { FileUpload } from "@/components/client-space/file-upload";
import { CountryPicker } from "@/components/country-picker";
import { useUploads } from "@/lib/useUploads";
import { COMMODITIES } from "@/lib/projectCommodities";
import { mono } from "@/lib/fonts";
import { apiFetch, useMe, type Me } from "@/lib/useClientSpace";

type ApiError = Error & { status?: number; details?: Record<string, string[]> };

export default function ProviderPage() {
  const router = useRouter();
  const me = useMe();

  useEffect(() => {
    if (me.status === "signed-out") router.replace("/sign-in");
  }, [me.status, router]);

  if (me.status === "loading" || me.status === "signed-out") return <Loader message="Loading..." />;

  if (me.status === "error") {
    return (
      <PageShell kicker="PROVIDER_SPACE" icon={<Briefcase className="h-4 w-4" />} title="Provider" accent="Space">
        <Panel>
          <p className="text-sm text-muted-foreground">Couldn&apos;t load your account: {me.message}</p>
        </Panel>
      </PageShell>
    );
  }

  const { role } = me.me;
  if (role === "client") return <ClientView me={me.me} onChange={me.reload} />;
  return <ProviderSpace isAdmin={role === "admin"} />;
}

function shellLinks(isAdmin: boolean): ShellLink[] {
  return [
    ...(isAdmin ? [{ href: "/admin", label: "Admin console", Icon: ShieldCheck }] : []),
    { href: "/account", label: "Account", Icon: UserRound },
    { href: "/projects", label: "View site", Icon: Globe },
  ];
}

// ---------------------------------------------------------------- client: apply to become a provider

const CLIENT_VIEWS = ["application"] as const;

function ClientView({ me, onChange }: { me: Me; onChange: () => void }) {
  const request = me.providerRequest;
  const params = useDashboardParams(CLIENT_VIEWS, "application");
  return (
    <DashboardShell
      space="Provider space"
      roleLabel="Client"
      nav={[{ view: "application", label: "Application", Icon: Briefcase }]}
      active={params.view}
      hrefFor={(v) => params.href(v)}
      links={shellLinks(false)}
    >
      <ViewHeader
        eyebrow="Provider application"
        title={request?.status === "pending" ? "Application received" : "Become a provider"}
        description={
          request?.status === "pending"
            ? undefined
            : "Providers list their mineral claims, mines, gemstones or specimens on MiningMaps. Buyers contact us, not you directly, and each property you submit is reviewed before it goes live."
        }
      />
      <div className="max-w-3xl">
      {request?.status === "pending" ? (
        <Panel>
          <div className="flex items-start gap-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-bold uppercase tracking-widest text-white">Application received</span>
                <StatusBadge status="pending" />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                You applied on {formatDate(request.createdAt)}. Our team reviews every application; once it is
                approved, this page lets you submit your properties.
              </p>
            </div>
          </div>
        </Panel>
      ) : (
        <>
          {request?.status === "rejected" && (
            <Panel className="mb-6 border-red-500/40">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-bold uppercase tracking-widest text-white">Previous application</span>
                <StatusBadge status="rejected" />
              </div>
              {request.reviewNote && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{request.reviewNote}</p>
              )}
              <p className="mt-3 text-sm text-muted-foreground">You can apply again below.</p>
            </Panel>
          )}
          <ApplicationForm onDone={onChange} />
        </>
      )}
      </div>
    </DashboardShell>
  );
}

function ApplicationForm({ onDone }: { onDone: () => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      providerType: f.get("providerType"),
      listingTypes: f.getAll("listingTypes"),
      company: f.get("company"),
      website: f.get("website"),
      phone: f.get("phone"),
      country: f.get("country"),
      motivation: f.get("motivation"),
      listingsDescription: f.get("listingsDescription"),
    };
    setBusy(true);
    setErrors({});
    try {
      await apiFetch("/api/provider-requests", { method: "POST", body: JSON.stringify(body) });
      toast.success("Application sent. We'll review it shortly.");
      onDone();
    } catch (err) {
      const e2 = err as ApiError;
      setErrors(fieldErrors(e2.details));
      toast.error(e2.details ? "Please check the highlighted fields" : e2.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel>
      <form onSubmit={submit} className="space-y-5" noValidate>
        <Field id="pr-type" label="I am a… *" error={errors.providerType}>
          <Select id="pr-type" name="providerType" required defaultValue="">
            <option value="" disabled>
              Select...
            </option>
            {Object.entries(PROVIDER_TYPES).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </Select>
        </Field>

        <fieldset className="space-y-2">
          <legend className="mb-1.5 text-sm font-medium">What do you want to list? *</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {Object.entries(LISTING_TYPES).map(([k, v]) => (
              <CheckChip key={k} name="listingTypes" value={k} label={v} />
            ))}
          </div>
          {errors.listingTypes && <p className="text-[11px] text-red-300">{errors.listingTypes}</p>}
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="pr-company" label="Company" error={errors.company}>
            <Input id="pr-company" name="company" autoComplete="organization" />
          </Field>
          <Field id="pr-country" label="Country *" error={errors.country}>
            <CountryPicker id="pr-country" name="country" invalid={!!errors.country} />
          </Field>
          <Field id="pr-phone" label="Phone / WhatsApp" error={errors.phone} hint="Only our team sees it.">
            <Input id="pr-phone" name="phone" type="tel" autoComplete="tel" />
          </Field>
          <Field id="pr-website" label="Website" error={errors.website}>
            <Input id="pr-website" name="website" type="url" placeholder="https://" />
          </Field>
        </div>

        <Field id="pr-motivation" label="Why do you want to become a provider? *" error={errors.motivation}>
          <Textarea id="pr-motivation" name="motivation" rows={4} required />
        </Field>
        <Field
          id="pr-listings"
          label="What would you list? *"
          hint="For example: 3 placer claims in Nevada, a gemstone lot, how many properties, rough asking prices."
          error={errors.listingsDescription}
        >
          <Textarea id="pr-listings" name="listingsDescription" rows={4} required />
        </Field>

        <button type="submit" className={btnPrimary} disabled={busy}>
          <Send className="h-4 w-4" /> {busy ? "Sending..." : "Send application"}
        </button>
      </form>
    </Panel>
  );
}

function CheckChip({ name, value, label }: { name: string; value: string; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 border border-border bg-background/60 px-3 py-2.5 text-xs uppercase tracking-widest text-white transition-colors hover:border-primary/60 has-[:checked]:border-primary has-[:checked]:bg-primary/10">
      <input type="checkbox" name={name} value={value} className="h-4 w-4 shrink-0 cursor-pointer accent-primary" />
      {label}
    </label>
  );
}

// ---------------------------------------------------------------- provider: my properties + submit

type MySubmission = {
  id: string;
  status: ReviewStatus;
  title: string;
  location: string;
  country: string;
  askingPrice: string;
  currency: string;
  commissionPercent: string | null;
  commissionType: string;
  commissionAmount: string | null;
  photoCount: number;
  documentCount: number;
  createdAt: string;
  reviewNote: string | null;
  projectId: string | null;
};

const PROVIDER_VIEWS = ["overview", "properties", "new"] as const;
type ProviderViewKey = (typeof PROVIDER_VIEWS)[number];

function ProviderSpace({ isAdmin }: { isAdmin: boolean }) {
  const params = useDashboardParams(PROVIDER_VIEWS, "overview");
  const [items, setItems] = useState<MySubmission[] | null>(null);

  const load = useCallback(() => {
    apiFetch<{ submissions: MySubmission[] }>("/api/submissions")
      .then((r) => setItems(r.submissions))
      .catch((e: Error) => toast.error(e.message));
  }, []);
  useEffect(load, [load]);

  const nav: NavItem<ProviderViewKey>[] = [
    { view: "overview", label: "Overview", Icon: LayoutDashboard },
    { view: "properties", label: "My properties", Icon: FileStack },
    { view: "new", label: "Submit a property", Icon: Plus },
  ];

  const submitButton = (
    <Link href={params.href("new")} scroll={false} className={btnPrimary}>
      <Plus className="h-4 w-4" /> Submit a property
    </Link>
  );

  return (
    <DashboardShell
      space="Provider space"
      roleLabel={isAdmin ? "Admin" : "Provider"}
      nav={nav}
      active={params.view}
      hrefFor={(v) => params.href(v)}
      links={shellLinks(isAdmin)}
    >
      {params.view === "overview" && (
        <>
          <ViewHeader
            eyebrow="Provider space"
            title="Overview"
            description="Where your properties stand. Each one is reviewed by our team before it goes live, and buyers contact us, not you."
            actions={submitButton}
          />
          <ProviderOverview items={items} propertiesHref={params.href("properties")} newHref={params.href("new")} />
        </>
      )}

      {params.view === "properties" && (
        <>
          <ViewHeader
            eyebrow="Provider space"
            title="My properties"
            description="Everything you have submitted, newest first, with notes from our team."
            actions={submitButton}
          />
          {items === null ? (
            <Loading />
          ) : items.length === 0 ? (
            <EmptyInvite newHref={params.href("new")} />
          ) : (
            <PropertyList items={items} />
          )}
        </>
      )}

      {params.view === "new" && (
        <>
          <ViewHeader
            eyebrow="Provider space"
            title="Submit a property"
            description="Fill in what you know; only the fields marked * are required. Our team reviews it before anything is published."
          />
          <div className="max-w-3xl">
            <SubmissionForm
              onCancel={() => params.set({ view: items?.length ? "properties" : "overview" })}
              onDone={() => {
                load();
                params.set({ view: "properties" });
              }}
            />
          </div>
        </>
      )}
    </DashboardShell>
  );
}

function Loading() {
  return <p className={`text-[11px] uppercase tracking-[0.2em] text-muted-foreground ${mono.className}`}>Loading…</p>;
}

function EmptyInvite({ newHref }: { newHref: string }) {
  return (
    <div className="border border-dashed border-border px-6 py-12 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-white">No properties yet</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        Submit your first property: claims, a mine, a gemstone lot or specimens. You can add photos and documents.
      </p>
      <Link href={newHref} scroll={false} className={`${btnPrimary} mt-6`}>
        <Plus className="h-4 w-4" /> Submit a property
      </Link>
    </div>
  );
}

function ProviderOverview({
  items,
  propertiesHref,
  newHref,
}: {
  items: MySubmission[] | null;
  propertiesHref: string;
  newHref: string;
}) {
  if (items === null) return <Loading />;
  if (items.length === 0) return <EmptyInvite newHref={newHref} />;

  const by = (s: ReviewStatus) => items.filter((i) => i.status === s).length;
  const notes = items.filter((i) => i.reviewNote).slice(0, 3);

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <Panel>
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white ${mono.className}`}>
            <FileStack className="h-4 w-4 text-primary" /> Your properties
          </h2>
          <Link
            href={propertiesHref}
            scroll={false}
            className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground hover:text-primary ${mono.className}`}
          >
            See all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <CoreLog
          label="Your properties by status"
          segments={[
            { label: "Under review", value: by("pending"), tone: "primary" },
            { label: "Live", value: by("approved"), tone: "secondary" },
            { label: "Not approved", value: by("rejected"), tone: "danger" },
          ]}
        />
        <ul className="mt-6 divide-y divide-border border-y border-border">
          {items.slice(0, 5).map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-3 py-2.5">
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-white">{s.title}</span>
                <span className={`block truncate text-[10px] uppercase tracking-[0.14em] text-muted-foreground ${mono.className}`}>
                  {formatPrice(s.askingPrice, s.currency)} · sent {formatDate(s.createdAt)}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                {s.projectId && (
                  <Link href={`/projects/${s.projectId}`} className="text-primary" aria-label={`View ${s.title} on the site`}>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                )}
                <StatusBadge status={s.status} />
              </span>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel>
        <h2 className={`mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white ${mono.className}`}>
          <MessageSquare className="h-4 w-4 text-primary" /> Notes from our team
        </h2>
        {notes.length === 0 ? (
          <p className="text-sm text-muted-foreground">No notes yet. When our team reviews a property, any note for you shows up here.</p>
        ) : (
          <ul className="space-y-4">
            {notes.map((s) => (
              <li key={s.id} className="border-l-2 border-primary/60 pl-4">
                <div className={`text-[10px] uppercase tracking-[0.16em] text-muted-foreground ${mono.className}`}>{s.title}</div>
                <p className="mt-1 text-sm leading-relaxed text-white/90">{s.reviewNote}</p>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

function PropertyList({ items }: { items: MySubmission[] }) {
  return (
    <div className="grid gap-px border border-border bg-border">
      {items.map((s) => (
        <div key={s.id} className="bg-background px-5 py-4 md:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-white">{s.title}</div>
              <div className={`mt-1 text-[11px] tracking-wider text-muted-foreground ${mono.className}`}>
                {s.location}, {s.country} · {formatPrice(s.askingPrice, s.currency)} · {formatCommission(s, s.currency)} commission ·{" "}
                {(s.photoCount > 0 || s.documentCount > 0) && `${fileCounts(s.photoCount, s.documentCount)} · `}submitted {formatDate(s.createdAt)}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={s.status} />
              {s.projectId && (
                <Link
                  href={`/projects/${s.projectId}`}
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-primary"
                >
                  View <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
          {s.reviewNote && (
            <p className="mt-3 border-l-2 border-primary/60 pl-3 text-sm text-muted-foreground">Note from our team: {s.reviewNote}</p>
          )}
        </div>
      ))}
    </div>
  );
}

const chip =
  "flex cursor-pointer items-center gap-2 border border-border bg-background/60 px-2.5 py-1.5 text-[11px] uppercase tracking-widest text-white has-[:checked]:border-primary has-[:checked]:bg-primary/10";

function SubmissionForm({ onDone, onCancel }: { onDone: () => void; onCancel?: () => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [category, setCategory] = useState("mineral_property");
  const [otherCommodity, setOtherCommodity] = useState(false);
  const [askingPrice, setAskingPrice] = useState("");
  const [currency, setCurrency] = useState<string>("USD");
  const [commissionType, setCommissionType] = useState<CommissionType>("percent");
  // A suggested rate ("5"), "other" (typed in), or "" (nothing chosen yet).
  const [percentChoice, setPercentChoice] = useState("");
  const price = Number(askingPrice);

  function changePrice(value: string) {
    setAskingPrice(value);
    // A suggestion that the new price no longer allows is unselected rather than left checked.
    if (percentChoice && percentChoice !== "other" && percentRefusedForPrice(Number(percentChoice), Number(value))) {
      setPercentChoice("");
    }
  }
  const photos = useUploads("photo");
  const documents = useUploads("document");
  const uploading = photos.busy || documents.busy;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (uploading) return void toast.error("Please wait until all files are uploaded.");
    if (photos.failed || documents.failed) {
      return void toast.error("Some files didn't upload. Try them again or remove them.");
    }
    const f = new FormData(e.currentTarget);
    const body: Record<string, unknown> = Object.fromEntries(
      [
        "title",
        "category",
        "location",
        "country",
        "latitude",
        "longitude",
        "claimNumbers",
        "area",
        "description",
        "askingPrice",
        "currency",
        "commissionAmount",
        "documentLinks",
      ].map((k) => [k, f.get(k)])
    );
    body.commodities = category === "mineral_property" ? f.getAll("commodities") : [];
    body.otherCommodities = category === "mineral_property" && otherCommodity ? f.get("otherCommodities") : null;
    body.commissionType = commissionType;
    body.commissionPercent = percentChoice === "other" ? f.get("commissionPercentOther") : percentChoice;
    body.photoIds = photos.ids;
    body.documentIds = documents.ids;
    setBusy(true);
    setErrors({});
    try {
      await apiFetch("/api/submissions", { method: "POST", body: JSON.stringify(body) });
      toast.success("Property submitted. It will appear on the site once our team approves it.");
      onDone();
    } catch (err) {
      const e2 = err as ApiError;
      setErrors(fieldErrors(e2.details));
      toast.error(e2.details ? "Please check the highlighted fields" : e2.message);
    } finally {
      setBusy(false);
    }
  }

  function cancel() {
    photos.clear();
    documents.clear();
    onCancel?.();
  }

  return (
    <Panel>
      <div className="mb-6 flex items-start justify-between gap-4">
        <h2 className={`text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground ${mono.className}`}>New property</h2>
        {onCancel && (
          <button type="button" onClick={cancel} className="text-muted-foreground hover:text-white" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      <p className="mb-6 border-l-2 border-secondary pl-4 text-xs leading-relaxed text-muted-foreground">
        Buyers contact Adamson Geomatics, not you directly, so the title, location and description can&apos;t
        include names, emails, phone numbers or links. Add photos and documents at the bottom: our team reviews
        them first, and documents are never published.
      </p>
      <form onSubmit={submit} className="space-y-5" noValidate>
        <Field id="sb-title" label="Title *" hint="e.g. Silver Sage Gold Placer Claim - Humboldt County, Nevada" error={errors.title}>
          <Input id="sb-title" name="title" required />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="sb-category" label="Type *" error={errors.category}>
            <Select id="sb-category" name="category" value={category} onChange={(e) => setCategory(e.target.value)}>
              {Object.entries(SUBMISSION_CATEGORIES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </Select>
          </Field>
          <Field id="sb-area" label="Size" hint="Area, number of claims, or weight" error={errors.area}>
            <Input id="sb-area" name="area" placeholder="20 acres / 527 ha / 55 kg" />
          </Field>
        </div>

        {category === "mineral_property" && (
          <fieldset className="space-y-2">
            <legend className="mb-1.5 text-sm font-medium">Commodities (main one first)</legend>
            <div className="flex flex-wrap gap-2">
              {FORM_COMMODITY_ORDER.map((k) => (
                <label key={k} className={chip}>
                  <input type="checkbox" name="commodities" value={k} className="h-3.5 w-3.5 accent-primary" />
                  {COMMODITIES[k].label.en}
                </label>
              ))}
              <label className={chip}>
                <input
                  type="checkbox"
                  checked={otherCommodity}
                  onChange={(e) => setOtherCommodity(e.target.checked)}
                  className="h-3.5 w-3.5 accent-primary"
                />
                Other
              </label>
            </div>
            {otherCommodity && (
              <Field
                id="sb-other-commodities"
                label="Other commodities"
                hint="e.g. graphite, gypsum, garnet"
                error={errors.otherCommodities}
              >
                <Input id="sb-other-commodities" name="otherCommodities" maxLength={200} />
              </Field>
            )}
          </fieldset>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="sb-location" label="Location *" hint="District, county or province" error={errors.location}>
            <Input id="sb-location" name="location" required />
          </Field>
          <Field id="sb-country" label="Country *" error={errors.country}>
            <CountryPicker id="sb-country" name="country" invalid={!!errors.country} />
          </Field>
          <Field id="sb-lat" label="Latitude" hint="Decimal degrees, e.g. 40.97" error={errors.latitude}>
            <Input id="sb-lat" name="latitude" inputMode="decimal" />
          </Field>
          <Field id="sb-lon" label="Longitude" hint="West is negative, e.g. -117.73" error={errors.longitude}>
            <Input id="sb-lon" name="longitude" inputMode="decimal" />
          </Field>
        </div>

        <Field id="sb-claims" label="Claim / tenure numbers" error={errors.claimNumbers}>
          <Input id="sb-claims" name="claimNumbers" placeholder="e.g. BLM NV105123456, or BC tenures 1081234, 1081235" />
        </Field>

        <Field
          id="sb-description"
          label="Description *"
          hint="History, geology, test results, access, permits, condition. Leave a blank line between paragraphs."
          error={errors.description}
        >
          <Textarea id="sb-description" name="description" rows={8} required />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="sb-price" label="Asking price *" error={errors.askingPrice}>
            <Input
              id="sb-price"
              name="askingPrice"
              inputMode="decimal"
              required
              placeholder="12000"
              value={askingPrice}
              onChange={(e) => changePrice(e.target.value)}
            />
          </Field>
          <Field id="sb-currency" label="Currency *" error={errors.currency}>
            <Select id="sb-currency" name="currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <fieldset className="space-y-3">
          <legend className="mb-1.5 text-sm font-medium">Commission offered *</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(COMMISSION_TYPES) as CommissionType[]).map((t) => (
              <label key={t} className={chip}>
                <input
                  type="radio"
                  name="commissionType"
                  value={t}
                  checked={commissionType === t}
                  onChange={() => setCommissionType(t)}
                  className="h-3.5 w-3.5 accent-primary"
                />
                {COMMISSION_TYPES[t]}
              </label>
            ))}
          </div>

          {commissionType === "percent" ? (
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Commission percentage">
                {COMMISSION_SUGGESTIONS.map((p) => {
                  const refused = percentRefusedForPrice(p, price);
                  return (
                    <label
                      key={p}
                      className={`${chip} ${refused ? "cursor-not-allowed opacity-40" : ""}`}
                      title={refused ? `Only for asking prices of ${LOW_PRICE_LIMIT.toLocaleString("en-US")} or more` : undefined}
                    >
                      <input
                        type="radio"
                        name="commissionChoice"
                        value={p}
                        checked={percentChoice === String(p)}
                        disabled={refused}
                        onChange={() => setPercentChoice(String(p))}
                        className="h-3.5 w-3.5 accent-primary"
                      />
                      {p}%
                    </label>
                  );
                })}
                <label className={chip}>
                  <input
                    type="radio"
                    name="commissionChoice"
                    value="other"
                    checked={percentChoice === "other"}
                    onChange={() => setPercentChoice("other")}
                    className="h-3.5 w-3.5 accent-primary"
                  />
                  Other
                </label>
              </div>
              {percentChoice === "other" && (
                <div className="flex max-w-[12rem] items-center gap-2">
                  <Input
                    id="sb-commission-other"
                    name="commissionPercentOther"
                    inputMode="decimal"
                    placeholder="e.g. 6 or 3.33"
                    aria-label="Commission percentage"
                    autoFocus
                  />
                  <span className="text-sm text-muted-foreground">%</span>
                </div>
              )}
              {errors.commissionPercent ? (
                <p className="text-[11px] leading-relaxed text-red-300">{errors.commissionPercent}</p>
              ) : (
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  The percentage of the sale price you offer Adamson Geomatics if this property sells through us.
                  Choose a suggestion, or Other to type your own (up to 2 decimals, e.g. 6 or 3.33). For asking prices
                  under {LOW_PRICE_LIMIT.toLocaleString("en-US")}, it must be more than {LOW_PRICE_MAX_REFUSED_PERCENT}%.
                  It is never shown on the listing.
                </p>
              )}
            </div>
          ) : (
            <Field
              id="sb-commission-amount"
              label={`Commission amount (${currency})`}
              hint="A fixed amount you pay Adamson Geomatics if this property sells through us, whatever the final price. It is never shown on the listing."
              error={errors.commissionAmount}
            >
              <div className="flex max-w-xs items-center gap-2">
                <Input id="sb-commission-amount" name="commissionAmount" inputMode="decimal" placeholder="e.g. 5000" />
                <span className="text-sm text-muted-foreground">{currency}</span>
              </div>
            </Field>
          )}
        </fieldset>

        <FileUpload
          kind="photo"
          label="Photos"
          hint="JPG, PNG or WebP. Large photos are made smaller automatically. Our team chooses which ones appear on the listing."
          uploads={photos}
        />
        <FileUpload
          kind="document"
          label="Documents"
          hint="Reports, maps, titles: PDF, Word, Excel, KMZ or KML, or a ZIP with your shapefile. 10 MB each. Only our team sees them."
          uploads={documents}
        />
        <Field
          id="sb-docs"
          label="Links to larger files"
          hint="For files over 10 MB: Google Drive, Dropbox or similar. Only our team sees them."
          error={errors.documentLinks}
        >
          <Textarea id="sb-docs" name="documentLinks" rows={2} />
        </Field>

        <div className="flex flex-wrap gap-3">
          <button type="submit" className={btnPrimary} disabled={busy || uploading}>
            <Send className="h-4 w-4" /> {busy ? "Submitting..." : uploading ? "Uploading files..." : "Submit for review"}
          </button>
          {onCancel && (
            <button type="button" className={btnSecondary} onClick={cancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </Panel>
  );
}
