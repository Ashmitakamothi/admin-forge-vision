import { useMemo, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import {
  DataCard, Table, THead, TBody, TableToolbar, Pagination,
} from "@/components/admin/DataTable";
import { CertificatePreview, type CertData } from "@/components/admin/CertificatePreview";
import {
  Sheet, SheetContent, SheetTitle, SheetDescription,
} from "@/components/ui/sheet";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  MoreHorizontal, Eye, Download, Ban, Link2, ShieldCheck, Search, Plus,
  CheckCircle2, XCircle, AlertCircle, Star, Pencil, Trash2, Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";

type CertStatus = "Active" | "Revoked";
type Cert = CertData & { status: CertStatus; template: string };

const CERTS: Cert[] = [
  { id: "AMB-CERT-2025-00184", user: "Layla Al Suwaidi",   course: "Advanced Forex Trading",     issueDate: "Apr 12, 2026", status: "Active",  template: "Classic Gold" },
  { id: "AMB-CERT-2025-00183", user: "Omar Khan",           course: "Crypto Fundamentals",        issueDate: "Apr 10, 2026", status: "Active",  template: "Modern Blue" },
  { id: "AMB-CERT-2025-00182", user: "Noura Al Marri",      course: "Technical Analysis Mastery", issueDate: "Apr 09, 2026", status: "Active",  template: "Classic Gold" },
  { id: "AMB-CERT-2025-00181", user: "Yusuf Ibrahim",       course: "Algorithmic Trading",        issueDate: "Apr 07, 2026", status: "Revoked", template: "Classic Gold" },
  { id: "AMB-CERT-2025-00180", user: "Hessa Al Falasi",     course: "Risk Management Pro",        issueDate: "Apr 05, 2026", status: "Active",  template: "Minimal Green" },
  { id: "AMB-CERT-2025-00179", user: "Daniel Lee",          course: "Advanced Forex Trading",     issueDate: "Apr 02, 2026", status: "Active",  template: "Classic Gold" },
  { id: "AMB-CERT-2025-00178", user: "Mariam Al Zaabi",     course: "Crypto Fundamentals",        issueDate: "Mar 30, 2026", status: "Active",  template: "Modern Blue" },
  { id: "AMB-CERT-2025-00177", user: "Khalid Rahman",       course: "Technical Analysis Mastery", issueDate: "Mar 28, 2026", status: "Revoked", template: "Classic Gold" },
];

type Template = {
  id: string; name: string; status: "Active" | "Inactive";
  isDefault?: boolean; accent: "gold" | "blue" | "green";
  title: string; subtitle: string;
};

const TEMPLATES: Template[] = [
  { id: "tpl-1", name: "Classic Gold",   status: "Active",   isDefault: true,  accent: "gold",  title: "Certificate of Completion", subtitle: "This certificate is proudly presented to" },
  { id: "tpl-2", name: "Modern Blue",    status: "Active",   accent: "blue",   title: "Certificate of Achievement", subtitle: "Awarded in recognition of" },
  { id: "tpl-3", name: "Minimal Green",  status: "Active",   accent: "green",  title: "Certificate of Excellence",  subtitle: "Presented with honor to" },
  { id: "tpl-4", name: "Executive Slate",status: "Inactive", accent: "gold",   title: "Certificate of Completion",  subtitle: "Awarded for successful completion" },
];

const COURSES = ["All courses", ...Array.from(new Set(CERTS.map((c) => c.course)))];

export function CertificatesPage() {
  const [tab, setTab] = useState("certificates");
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("All courses");
  const [status, setStatus] = useState<"All" | CertStatus>("All");
  const [preview, setPreview] = useState<Cert | null>(null);
  const [revoke, setRevoke] = useState<Cert | null>(null);

  const filtered = useMemo(() => CERTS.filter((c) => {
    if (course !== "All courses" && c.course !== course) return false;
    if (status !== "All" && c.status !== status) return false;
    if (search) {
      const s = search.toLowerCase();
      if (!c.id.toLowerCase().includes(s) &&
          !c.user.toLowerCase().includes(s) &&
          !c.course.toLowerCase().includes(s)) return false;
    }
    return true;
  }), [search, course, status]);

  const stats = useMemo(() => ({
    total: CERTS.length,
    active: CERTS.filter((c) => c.status === "Active").length,
    revoked: CERTS.filter((c) => c.status === "Revoked").length,
    thisMonth: CERTS.length, // mock
  }), []);

  const copyLink = (id: string) => {
    const link = `https://verify.amberon.academy/c/${id}`;
    navigator.clipboard?.writeText(link).catch(() => {});
  };

  return (
    <AdminLayout>
      <PageHeader
        title="Certificates"
        description="Issue, verify and manage course certificates with full audit trail."
        breadcrumbs={[{ label: "Admin" }, { label: "Certificates" }]}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4" /> Bulk issue
            </Button>
            <Button size="sm" className="bg-gold text-gold-foreground hover:bg-gold-deep hover:text-white">
              <Plus className="h-4 w-4" /> Issue certificate
            </Button>
          </>
        }
      />

      {/* trust stats */}
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile label="Total issued" value={stats.total} icon={<ShieldCheck className="h-4 w-4" />} tint="info" />
        <StatTile label="Active" value={stats.active} icon={<CheckCircle2 className="h-4 w-4" />} tint="success" />
        <StatTile label="Revoked" value={stats.revoked} icon={<XCircle className="h-4 w-4" />} tint="danger" />
        <StatTile label="This month" value={stats.thisMonth} icon={<Star className="h-4 w-4" />} tint="gold" />
      </div>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
          <TabsTrigger value="verify">Verify</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        {/* === CERTIFICATES LIST === */}
        <TabsContent value="certificates" className="mt-0">
          <DataCard>
            <div className="flex flex-col gap-3 border-b border-border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 flex-wrap items-center gap-2">
                <div className="relative max-w-sm flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={search} onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search certificate ID, user, or course…"
                    className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/30"
                  />
                </div>
                <select
                  value={course} onChange={(e) => setCourse(e.target.value)}
                  className="h-9 rounded-md border border-border bg-background px-2 text-xs font-medium text-foreground"
                >
                  {COURSES.map((c) => <option key={c}>{c}</option>)}
                </select>
                <select
                  value={status} onChange={(e) => setStatus(e.target.value as any)}
                  className="h-9 rounded-md border border-border bg-background px-2 text-xs font-medium text-foreground"
                >
                  <option value="All">All status</option>
                  <option value="Active">Active</option>
                  <option value="Revoked">Revoked</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" /> Export CSV
                </Button>
              </div>
            </div>

            <Table>
              <THead>
                <th>Certificate ID</th>
                <th>User</th>
                <th>Course</th>
                <th>Issue Date</th>
                <th>Status</th>
                <th className="text-right pr-4">Actions</th>
              </THead>
              <TBody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <button
                        onClick={() => setPreview(c)}
                        className="font-mono text-xs font-semibold text-foreground hover:text-gold-deep"
                      >
                        {c.id}
                      </button>
                    </td>
                    <td className="font-medium text-foreground">{c.user}</td>
                    <td className="text-muted-foreground">{c.course}</td>
                    <td className="text-muted-foreground">{c.issueDate}</td>
                    <td>
                      <StatusBadge tone={c.status === "Active" ? "success" : "danger"}>
                        {c.status}
                      </StatusBadge>
                    </td>
                    <td className="pr-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => setPreview(c)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium hover:bg-accent"
                        >
                          <Eye className="h-3.5 w-3.5" /> View
                        </button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border hover:bg-accent">
                              <MoreHorizontal className="h-4 w-4" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem><Download className="mr-2 h-4 w-4" /> Download PDF</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => copyLink(c.id)}>
                              <Link2 className="mr-2 h-4 w-4" /> Copy verify link
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {c.status === "Active" ? (
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => setRevoke(c)}
                              >
                                <Ban className="mr-2 h-4 w-4" /> Revoke
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem><CheckCircle2 className="mr-2 h-4 w-4" /> Reinstate</DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="py-12 text-center text-sm text-muted-foreground">
                    No certificates match the current filters.
                  </td></tr>
                )}
              </TBody>
            </Table>
            <Pagination total={filtered.length} page={1} perPage={10} />
          </DataCard>
        </TabsContent>

        {/* === VERIFY === */}
        <TabsContent value="verify" className="mt-0">
          <VerifyPanel onPreview={(id) => {
            const found = CERTS.find((c) => c.id === id);
            if (found) setPreview(found);
          }} />
        </TabsContent>

        {/* === TEMPLATES === */}
        <TabsContent value="templates" className="mt-0">
          <TemplatesGrid />
        </TabsContent>
      </Tabs>

      {/* Preview Sheet */}
      <Sheet open={!!preview} onOpenChange={(o) => !o && setPreview(null)}>
        <SheetContent side="right" className="w-full overflow-y-auto p-0 sm:max-w-3xl">
          {preview && (
            <div className="flex h-full flex-col">
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 px-6 py-4 backdrop-blur">
                <div>
                  <SheetTitle className="text-base">Certificate Preview</SheetTitle>
                  <SheetDescription className="text-xs font-mono">{preview.id}</SheetDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" onClick={() => copyLink(preview.id)}>
                    <Link2 className="h-4 w-4" /> Copy link
                  </Button>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4" /> Download
                  </Button>
                  {preview.status === "Active" && (
                    <Button size="sm" variant="destructive" onClick={() => { setRevoke(preview); }}>
                      <Ban className="h-4 w-4" /> Revoke
                    </Button>
                  )}
                </div>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-6 p-6 lg:grid-cols-[1fr_280px]">
                <div>
                  <CertificatePreview data={preview} />
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-[oklch(0.55_0.18_155)]" />
                    Scan the QR on the certificate to verify authenticity.
                  </p>
                </div>

                <aside className="rounded-xl border border-border bg-secondary/40 p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold">Verification</h4>
                    <StatusBadge tone={preview.status === "Active" ? "success" : "danger"}>
                      {preview.status}
                    </StatusBadge>
                  </div>
                  <dl className="mt-4 space-y-3 text-xs">
                    <Row label="Certificate ID" value={<span className="font-mono">{preview.id}</span>} />
                    <Row label="Issued to" value={preview.user} />
                    <Row label="Course" value={preview.course} />
                    <Row label="Issue date" value={preview.issueDate} />
                    <Row label="Template" value={preview.template} />
                    <Row label="Verify URL" value={
                      <span className="break-all text-[11px] text-info">verify.amberon.academy/c/{preview.id}</span>
                    } />
                  </dl>
                  <div className="mt-4 rounded-lg border border-[oklch(0.7_0.15_155/0.3)] bg-success-soft p-3 text-[11px] leading-relaxed text-[oklch(0.4_0.12_155)]">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <ShieldCheck className="h-3.5 w-3.5" /> Authentic
                    </div>
                    Signed by Amberon Academy CA · SHA-256 verified.
                  </div>
                </aside>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Revoke confirmation */}
      <Dialog open={!!revoke} onOpenChange={(o) => !o && setRevoke(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-danger-soft text-[oklch(0.5_0.2_25)]">
              <AlertCircle className="h-5 w-5" />
            </div>
            <DialogTitle>Revoke certificate?</DialogTitle>
            <DialogDescription>
              This will permanently mark <span className="font-mono text-foreground">{revoke?.id}</span> as revoked.
              The verification page will display a “Revoked” status. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-md border border-border bg-secondary/50 p-3 text-xs">
            <div><span className="text-muted-foreground">User:</span> <span className="font-medium">{revoke?.user}</span></div>
            <div><span className="text-muted-foreground">Course:</span> <span className="font-medium">{revoke?.course}</span></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRevoke(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => setRevoke(null)}>
              <Ban className="h-4 w-4" /> Revoke certificate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-foreground">{value}</dd>
    </div>
  );
}

function StatTile({
  label, value, icon, tint,
}: {
  label: string; value: number | string; icon: React.ReactNode;
  tint: "info" | "success" | "danger" | "gold";
}) {
  const map = {
    info:    "bg-info-soft text-[oklch(0.45_0.13_240)]",
    success: "bg-success-soft text-[oklch(0.4_0.12_155)]",
    danger:  "bg-danger-soft text-[oklch(0.5_0.2_25)]",
    gold:    "bg-gold-soft text-gold-deep",
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-card">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className={cn("inline-flex h-7 w-7 items-center justify-center rounded-md", map[tint])}>{icon}</span>
      </div>
      <div className="mt-2 text-2xl font-semibold text-foreground">{value}</div>
    </div>
  );
}

/* ============================ VERIFY ============================ */
function VerifyPanel({ onPreview }: { onPreview: (id: string) => void }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<null | {
    state: "valid" | "revoked" | "invalid"; cert?: Cert;
  }>(null);

  const verify = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const found = CERTS.find((c) => c.id.toLowerCase() === trimmed.toLowerCase());
    if (!found) setResult({ state: "invalid" });
    else if (found.status === "Revoked") setResult({ state: "revoked", cert: found });
    else setResult({ state: "valid", cert: found });
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[420px_1fr]">
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-info-soft text-[oklch(0.45_0.13_240)]">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold">Verify a certificate</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Enter the certificate ID to confirm authenticity. Try{" "}
          <button className="font-mono text-foreground underline" onClick={() => setInput("AMB-CERT-2025-00184")}>
            AMB-CERT-2025-00184
          </button>.
        </p>
        <div className="mt-4 space-y-2">
          <Label className="text-xs">Certificate ID</Label>
          <Input
            value={input} onChange={(e) => setInput(e.target.value)}
            placeholder="AMB-CERT-YYYY-XXXXX"
            className="font-mono text-sm"
            onKeyDown={(e) => e.key === "Enter" && verify()}
          />
          <Button className="w-full bg-gold text-gold-foreground hover:bg-gold-deep hover:text-white" onClick={verify}>
            <ShieldCheck className="h-4 w-4" /> Verify certificate
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        {!result && (
          <div className="flex h-full flex-col items-center justify-center py-16 text-center">
            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">Verification result will appear here</p>
            <p className="mt-1 text-xs text-muted-foreground">Enter a certificate ID and press Verify.</p>
          </div>
        )}

        {result && (
          <div>
            <ResultBanner state={result.state} />
            {result.cert && (
              <>
                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 text-xs">
                  <Row label="Certificate ID" value={<span className="font-mono">{result.cert.id}</span>} />
                  <Row label="Status" value={
                    <StatusBadge tone={result.cert.status === "Active" ? "success" : "danger"}>
                      {result.cert.status}
                    </StatusBadge>
                  } />
                  <Row label="Issued to" value={result.cert.user} />
                  <Row label="Course" value={result.cert.course} />
                  <Row label="Issue date" value={result.cert.issueDate} />
                  <Row label="Template" value={result.cert.template} />
                </dl>
                <div className="mt-5 flex items-center gap-2">
                  <Button size="sm" variant="outline" onClick={() => onPreview(result.cert!.id)}>
                    <Eye className="h-4 w-4" /> View certificate
                  </Button>
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ResultBanner({ state }: { state: "valid" | "revoked" | "invalid" }) {
  if (state === "valid") return (
    <div className="flex items-start gap-3 rounded-lg border border-[oklch(0.7_0.15_155/0.3)] bg-success-soft p-4">
      <CheckCircle2 className="mt-0.5 h-5 w-5 text-[oklch(0.55_0.18_155)]" />
      <div>
        <div className="text-sm font-semibold text-[oklch(0.4_0.12_155)]">Certificate is valid</div>
        <div className="text-xs text-[oklch(0.4_0.12_155)]/80">Authenticity confirmed by Amberon Academy.</div>
      </div>
    </div>
  );
  if (state === "revoked") return (
    <div className="flex items-start gap-3 rounded-lg border border-[oklch(0.62_0.22_25/0.3)] bg-danger-soft p-4">
      <Ban className="mt-0.5 h-5 w-5 text-[oklch(0.6_0.22_25)]" />
      <div>
        <div className="text-sm font-semibold text-[oklch(0.5_0.2_25)]">Certificate has been revoked</div>
        <div className="text-xs text-[oklch(0.5_0.2_25)]/80">This certificate is no longer recognized as valid.</div>
      </div>
    </div>
  );
  return (
    <div className="flex items-start gap-3 rounded-lg border border-border bg-secondary p-4">
      <XCircle className="mt-0.5 h-5 w-5 text-muted-foreground" />
      <div>
        <div className="text-sm font-semibold">Certificate not found</div>
        <div className="text-xs text-muted-foreground">No record matches the provided ID. Please double-check.</div>
      </div>
    </div>
  );
}

/* ============================ TEMPLATES ============================ */
function TemplatesGrid() {
  const [editing, setEditing] = useState<Template | null>(null);

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold">Certificate templates</h3>
          <p className="text-xs text-muted-foreground">Set the default look used when issuing new certificates.</p>
        </div>
        <Button size="sm" className="bg-gold text-gold-foreground hover:bg-gold-deep hover:text-white">
          <Plus className="h-4 w-4" /> New template
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {TEMPLATES.map((t) => (
          <div key={t.id} className={cn(
            "group overflow-hidden rounded-xl border bg-card shadow-card transition",
            t.isDefault ? "border-gold/60 ring-1 ring-gold/30" : "border-border hover:border-foreground/20",
          )}>
            <div className="relative aspect-[1.414/1] overflow-hidden bg-secondary p-3">
              <CertificatePreview
                data={{
                  id: "AMB-CERT-PREVIEW",
                  user: "Sample Name",
                  course: "Sample Course Title",
                  issueDate: "Apr 12, 2026",
                }}
                accent={t.accent}
                className="pointer-events-none scale-[0.98]"
              />
              {t.isDefault && (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[10px] font-semibold text-gold-foreground shadow">
                  <Star className="h-3 w-3 fill-current" /> Default
                </span>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-border px-4 py-3">
              <div>
                <div className="text-sm font-semibold">{t.name}</div>
                <StatusBadge tone={t.status === "Active" ? "success" : "neutral"} className="mt-1">
                  {t.status}
                </StatusBadge>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setEditing(t)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium hover:bg-accent"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border hover:bg-accent">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    {!t.isDefault && (
                      <DropdownMenuItem><Star className="mr-2 h-4 w-4" /> Set as default</DropdownMenuItem>
                    )}
                    <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> Preview</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive focus:text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        ))}
      </div>

      <TemplateEditor template={editing} onClose={() => setEditing(null)} />
    </>
  );
}

function TemplateEditor({ template, onClose }: { template: Template | null; onClose: () => void }) {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [accent, setAccent] = useState<"gold" | "blue" | "green">("gold");
  const [showQR, setShowQR] = useState(true);

  // sync when template changes
  const tplKey = template?.id ?? "";
  const lastKey = (TemplateEditor as any)._k as string | undefined;
  if (template && tplKey !== lastKey) {
    (TemplateEditor as any)._k = tplKey;
    queueMicrotask(() => {
      setTitle(template.title);
      setSubtitle(template.subtitle);
      setAccent(template.accent);
      setShowQR(true);
    });
  }

  return (
    <Sheet open={!!template} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="w-full overflow-y-auto p-0 sm:max-w-4xl">
        {template && (
          <div className="flex h-full flex-col">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 px-6 py-4 backdrop-blur">
              <div>
                <SheetTitle className="text-base">Edit template</SheetTitle>
                <SheetDescription className="text-xs">{template.name}</SheetDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={onClose}>Cancel</Button>
                <Button size="sm" className="bg-gold text-gold-foreground hover:bg-gold-deep hover:text-white" onClick={onClose}>
                  Save template
                </Button>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-6 p-6 lg:grid-cols-[360px_1fr]">
              <div className="space-y-5">
                <Field label="Template name">
                  <Input defaultValue={template.name} />
                </Field>
                <Field label="Title text">
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} />
                </Field>
                <Field label="Subtitle text">
                  <Textarea rows={2} value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
                </Field>

                <Field label="Accent color">
                  <div className="flex gap-2">
                    {(["gold", "blue", "green"] as const).map((a) => (
                      <button
                        key={a} onClick={() => setAccent(a)}
                        className={cn(
                          "h-9 flex-1 rounded-md border text-xs font-medium capitalize",
                          accent === a ? "border-foreground/40 bg-accent" : "border-border hover:bg-accent",
                        )}
                      >
                        <span className={cn(
                          "mr-2 inline-block h-3 w-3 rounded-full align-middle",
                          a === "gold" && "bg-gold",
                          a === "blue" && "bg-[oklch(0.65_0.13_240)]",
                          a === "green" && "bg-[oklch(0.7_0.15_155)]",
                        )} />
                        {a}
                      </button>
                    ))}
                  </div>
                </Field>

                <div className="grid grid-cols-2 gap-3">
                  <UploadField label="Logo" />
                  <UploadField label="Signature" />
                </div>
                <UploadField label="Background design" />

                <div className="flex items-center justify-between rounded-md border border-border p-3">
                  <div>
                    <div className="text-sm font-medium">Show QR code</div>
                    <div className="text-xs text-muted-foreground">Shown on the bottom-right of the certificate.</div>
                  </div>
                  <Switch checked={showQR} onCheckedChange={setShowQR} />
                </div>
              </div>

              <div>
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Live preview
                </div>
                <CertificatePreview
                  accent={accent}
                  data={{
                    id: "AMB-CERT-PREVIEW",
                    user: "Sample Recipient",
                    course: "Sample Course Title",
                    issueDate: "Apr 12, 2026",
                  }}
                />
                <p className="mt-2 text-xs text-muted-foreground">
                  Changes update in real time. Save to apply across new issuances using this template.
                </p>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      {children}
    </div>
  );
}

function UploadField({ label }: { label: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      <button className="flex h-20 w-full flex-col items-center justify-center gap-1 rounded-md border border-dashed border-border bg-secondary/30 text-xs text-muted-foreground hover:border-foreground/30 hover:bg-secondary">
        <Upload className="h-4 w-4" />
        Click to upload
      </button>
    </div>
  );
}
