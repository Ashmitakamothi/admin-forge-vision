import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import {
  DataCard, Table, THead, TBody, Pagination,
} from "@/components/admin/DataTable";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  Tabs, TabsContent, TabsList, TabsTrigger,
} from "@/components/ui/tabs";
import { Clock, ListChecks, Target, Repeat, Sparkles, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const COURSES = [
  "Advanced Forex Trading",
  "Crypto Fundamentals",
  "Technical Analysis Mastery",
  "Algorithmic Trading",
  "Risk Management 101",
];

type Result = {
  id: string; user: string; email: string; course: string;
  score: number; status: "Pass" | "Fail"; attempt: number; date: string;
};

const RESULTS: Result[] = [
  { id: "R-9001", user: "Ethan Walker",  email: "ethan@acme.com",  course: "Advanced Forex Trading", score: 88, status: "Pass", attempt: 1, date: "Apr 28, 2026" },
  { id: "R-9002", user: "Mia Chen",      email: "mia@acme.com",    course: "Crypto Fundamentals",    score: 62, status: "Fail", attempt: 2, date: "Apr 27, 2026" },
  { id: "R-9003", user: "Noah Patel",    email: "noah@acme.com",   course: "Technical Analysis Mastery", score: 92, status: "Pass", attempt: 1, date: "Apr 26, 2026" },
  { id: "R-9004", user: "Sara Lin",      email: "sara@acme.com",   course: "Algorithmic Trading",    score: 71, status: "Pass", attempt: 1, date: "Apr 25, 2026" },
  { id: "R-9005", user: "Ravi Mehta",    email: "ravi@acme.com",   course: "Risk Management 101",    score: 55, status: "Fail", attempt: 1, date: "Apr 24, 2026" },
];

export function ExamsPage() {
  const [course, setCourse] = useState(COURSES[0]);
  const [passing, setPassing] = useState(70);
  const [duration, setDuration] = useState(45);
  const [count, setCount] = useState(20);
  const [attempts, setAttempts] = useState(2);
  const [randomize, setRandomize] = useState(true);
  const [showResult, setShowResult] = useState(true);
  const [pickMode, setPickMode] = useState<"auto" | "manual">("auto");

  return (
    <AdminLayout>
      <PageHeader
        title="Exams"
        description="Configure course exams, manage selections and review attempts."
        breadcrumbs={[{ label: "Exams" }, { label: "Exam Setup" }]}
        actions={<Button variant="gold">Save Exam</Button>}
      />

      <Tabs defaultValue="setup" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="setup">Exam Setup</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
        </TabsList>

        {/* ---------------- SETUP ---------------- */}
        <TabsContent value="setup" className="space-y-5">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* LEFT: settings */}
            <div className="space-y-5 lg:col-span-2">
              <Card title="Exam Settings" subtitle="Define the basic exam configuration for the selected course.">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Course">
                    <select
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm"
                    >
                      {COURSES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </Field>
                  <Field label="Passing Percentage">
                    <div className="relative">
                      <Input type="number" value={passing} onChange={(e) => setPassing(+e.target.value)} />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">%</span>
                    </div>
                  </Field>
                  <Field label="Time Limit">
                    <div className="relative">
                      <Input type="number" value={duration} onChange={(e) => setDuration(+e.target.value)} />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">min</span>
                    </div>
                  </Field>
                  <Field label="Number of Questions">
                    <Input type="number" value={count} onChange={(e) => setCount(+e.target.value)} />
                  </Field>
                  <Field label="Number of Attempts">
                    <Input type="number" value={attempts} onChange={(e) => setAttempts(+e.target.value)} />
                  </Field>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <ToggleRow
                    icon={<Repeat className="h-4 w-4" />}
                    label="Randomize Questions"
                    sub="Shuffle question order per attempt"
                    checked={randomize}
                    onChange={setRandomize}
                  />
                  <ToggleRow
                    icon={<Sparkles className="h-4 w-4" />}
                    label="Show Result Instantly"
                    sub="Display score immediately after submission"
                    checked={showResult}
                    onChange={setShowResult}
                  />
                </div>
              </Card>

              <Card title="Question Selection" subtitle="Choose how questions are picked from the question bank.">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <SelectModeCard
                    active={pickMode === "auto"}
                    onClick={() => setPickMode("auto")}
                    title="Auto pick from bank"
                    desc="System randomly picks N active questions for this course."
                  />
                  <SelectModeCard
                    active={pickMode === "manual"}
                    onClick={() => setPickMode("manual")}
                    title="Select manually"
                    desc="Hand-pick exact questions from the question bank."
                  />
                </div>

                {pickMode === "auto" ? (
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Source Course">
                      <select className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm">
                        <option>{course}</option>
                      </select>
                    </Field>
                    <Field label="Pick Count">
                      <Input type="number" value={count} onChange={(e) => setCount(+e.target.value)} />
                    </Field>
                    <p className="text-[11px] text-muted-foreground sm:col-span-2">
                      Difficulty-based selection coming soon.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4">
                    <div className="relative mb-3">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        placeholder="Search questions in bank…"
                        className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/30"
                      />
                    </div>
                    <div className="divide-y divide-border rounded-lg border border-border bg-card">
                      {[
                        "Which of the following best describes a bullish engulfing candlestick pattern?",
                        "RSI values above 70 typically indicate that an asset is overbought.",
                        "Which factors should be considered when sizing a position?",
                        "What is the primary purpose of walk-forward analysis in strategy development?",
                      ].map((t, i) => (
                        <label key={i} className="flex cursor-pointer items-center gap-3 px-3 py-2.5 hover:bg-secondary/40">
                          <input type="checkbox" defaultChecked={i < 2} className="h-4 w-4 accent-[oklch(0.21_0.03_264)]" />
                          <span className="flex-1 truncate text-sm text-foreground">{t}</span>
                          <span className="text-[11px] text-muted-foreground">Q-100{i + 1}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </div>

            {/* RIGHT: preview */}
            <div className="space-y-5">
              <Card title="Exam Preview" subtitle="Live summary of the current configuration.">
                <div className="space-y-3">
                  <PreviewRow icon={<ListChecks className="h-4 w-4" />} label="Total Questions" value={`${count}`} />
                  <PreviewRow icon={<Clock className="h-4 w-4" />} label="Estimated Duration" value={`${duration} min`} />
                  <PreviewRow icon={<Target className="h-4 w-4" />} label="Passing Score" value={`${passing}%`} />
                  <PreviewRow icon={<Repeat className="h-4 w-4" />} label="Allowed Attempts" value={`${attempts}`} />
                </div>

                <div className="mt-4 rounded-lg border border-border bg-secondary/40 p-3">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Course</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{course}</div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {randomize && <Chip>Randomized</Chip>}
                    {showResult && <Chip>Instant Result</Chip>}
                    <Chip>{pickMode === "auto" ? "Auto pick" : "Manual pick"}</Chip>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* ---------------- RESULTS ---------------- */}
        <TabsContent value="results">
          <DataCard>
            <div className="flex flex-col gap-3 border-b border-border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 flex-wrap items-center gap-2">
                <input
                  placeholder="Search by user or email…"
                  className="h-9 w-full max-w-xs rounded-md border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
                <select className="h-8 rounded-md border border-border bg-card px-2 text-xs">
                  <option>All courses</option>
                  {COURSES.map(c => <option key={c}>{c}</option>)}
                </select>
                <select className="h-8 rounded-md border border-border bg-card px-2 text-xs">
                  <option>All status</option>
                  <option>Pass</option>
                  <option>Fail</option>
                </select>
              </div>
              <Button variant="outline" size="sm">Export CSV</Button>
            </div>
            <Table>
              <THead>
                <th>User</th>
                <th>Course</th>
                <th className="w-[100px]">Score</th>
                <th className="w-[100px]">Status</th>
                <th className="w-[90px]">Attempt</th>
                <th className="w-[140px]">Date</th>
              </THead>
              <TBody>
                {RESULTS.map(r => (
                  <tr key={r.id}>
                    <td>
                      <div className="text-sm font-medium text-foreground">{r.user}</div>
                      <div className="text-[11px] text-muted-foreground">{r.email}</div>
                    </td>
                    <td className="text-sm text-foreground">{r.course}</td>
                    <td>
                      <span className={cn(
                        "text-sm font-semibold",
                        r.status === "Pass" ? "text-[oklch(0.45_0.15_155)]" : "text-[oklch(0.5_0.2_25)]",
                      )}>{r.score}%</span>
                    </td>
                    <td><StatusBadge tone={r.status === "Pass" ? "success" : "danger"}>{r.status}</StatusBadge></td>
                    <td className="text-sm text-muted-foreground">#{r.attempt}</td>
                    <td className="text-sm text-muted-foreground">{r.date}</td>
                  </tr>
                ))}
              </TBody>
            </Table>
            <Pagination total={RESULTS.length} page={1} perPage={10} />
          </DataCard>
        </TabsContent>
      </Tabs>
    </AdminLayout>
  );
}

/* ---------- helpers ---------- */

function Card({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function ToggleRow({
  icon, label, sub, checked, onChange,
}: { icon: React.ReactNode; label: string; sub: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2.5">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 text-muted-foreground">{icon}</span>
        <div>
          <div className="text-sm font-medium text-foreground">{label}</div>
          <div className="text-[11px] text-muted-foreground">{sub}</div>
        </div>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function SelectModeCard({
  active, onClick, title, desc,
}: { active: boolean; onClick: () => void; title: string; desc: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-xl border px-4 py-3 text-left transition-colors",
        active ? "border-gold bg-gold-soft/40 ring-1 ring-gold/30" : "border-border bg-card hover:bg-secondary/60",
      )}
    >
      <div className="text-sm font-semibold text-foreground">{title}</div>
      <div className="mt-0.5 text-[11px] text-muted-foreground">{desc}</div>
    </button>
  );
}

function PreviewRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2.5">
      <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
        <span className="text-muted-foreground">{icon}</span>
        {label}
      </div>
      <div className="text-sm font-semibold text-foreground">{value}</div>
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-card px-2 py-0.5 text-[11px] font-medium text-foreground ring-1 ring-inset ring-border">
      {children}
    </span>
  );
}
