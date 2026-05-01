import { useMemo, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { QuestionFormDrawer, type QType } from "@/components/admin/QuestionFormDrawer";
import {
  DataCard, Table, THead, TBody, TableToolbar, Pagination,
} from "@/components/admin/DataTable";
import {
  Sheet, SheetContent, SheetTitle, SheetDescription,
} from "@/components/ui/sheet";
import { MoreHorizontal, Pencil, Copy, Trash2, Check } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type QStatus = "Active" | "Draft";

type Question = {
  id: string;
  course: string;
  text: string;
  type: QType;
  status: QStatus;
  options: string[];
  correct: number[];
  explanation?: string;
};

const QUESTIONS: Question[] = [
  {
    id: "Q-1001", course: "Advanced Forex Trading", type: "single", status: "Active",
    text: "Which of the following best describes a bullish engulfing candlestick pattern?",
    options: [
      "A small green candle followed by a larger red candle",
      "A small red candle followed by a larger green candle that engulfs it",
      "Two consecutive doji candles at a market top",
      "A long upper wick with no lower wick",
    ],
    correct: [1],
    explanation: "A bullish engulfing pattern occurs when a small bearish candle is fully engulfed by a larger bullish candle, signaling potential reversal.",
  },
  {
    id: "Q-1002", course: "Crypto Fundamentals", type: "multiple", status: "Active",
    text: "Which of these are valid consensus mechanisms used in blockchain networks?",
    options: ["Proof of Work", "Proof of Stake", "Proof of Authority", "Proof of Identity"],
    correct: [0, 1, 2],
  },
  {
    id: "Q-1003", course: "Technical Analysis Mastery", type: "boolean", status: "Active",
    text: "RSI values above 70 typically indicate that an asset is overbought.",
    options: ["True", "False"], correct: [0],
  },
  {
    id: "Q-1004", course: "Algorithmic Trading", type: "single", status: "Draft",
    text: "What is the primary purpose of walk-forward analysis in strategy development?",
    options: [
      "To curve-fit parameters to historical data",
      "To validate strategy robustness on out-of-sample data",
      "To increase trade frequency",
      "To minimize commission costs",
    ],
    correct: [1],
  },
  {
    id: "Q-1005", course: "Risk Management 101", type: "multiple", status: "Active",
    text: "Which factors should be considered when sizing a position?",
    options: ["Account equity", "Stop-loss distance", "Recent news headlines only", "Risk per trade"],
    correct: [0, 1, 3],
  },
  {
    id: "Q-1006", course: "Crypto Fundamentals", type: "boolean", status: "Draft",
    text: "Bitcoin's supply is capped at 21 million coins.",
    options: ["True", "False"], correct: [0],
  },
  {
    id: "Q-1007", course: "Options & Derivatives", type: "single", status: "Active",
    text: "Which Greek measures the rate of change of an option's delta with respect to the underlying price?",
    options: ["Theta", "Vega", "Gamma", "Rho"], correct: [2],
  },
];

const typeMeta: Record<QType, { label: string; cls: string }> = {
  single:   { label: "Single Choice",   cls: "bg-info-soft text-[oklch(0.45_0.13_240)] ring-1 ring-inset ring-[oklch(0.65_0.13_240/0.2)]" },
  multiple: { label: "Multiple Choice", cls: "bg-[oklch(0.96_0.04_300)] text-[oklch(0.45_0.18_300)] ring-1 ring-inset ring-[oklch(0.6_0.18_300/0.2)]" },
  boolean:  { label: "True / False",    cls: "bg-secondary text-muted-foreground ring-1 ring-inset ring-border" },
};

function TypeBadge({ type }: { type: QType }) {
  const m = typeMeta[type];
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium", m.cls)}>
      {m.label}
    </span>
  );
}

export function QuestionsPage() {
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState<string>("All");
  const [type, setType] = useState<string>("All");
  const [status, setStatus] = useState<string>("All");
  const [openCreate, setOpenCreate] = useState(false);
  const [preview, setPreview] = useState<Question | null>(null);

  const courses = useMemo(() => ["All", ...Array.from(new Set(QUESTIONS.map(q => q.course)))], []);

  const rows = useMemo(() => QUESTIONS.filter(q => {
    if (search && !q.text.toLowerCase().includes(search.toLowerCase())) return false;
    if (course !== "All" && q.course !== course) return false;
    if (type !== "All" && q.type !== type) return false;
    if (status !== "All" && q.status !== status) return false;
    return true;
  }), [search, course, type, status]);

  return (
    <AdminLayout>
      <PageHeader
        title="Question Bank"
        description="Central repository of exam questions across all courses."
        breadcrumbs={[{ label: "Exams" }, { label: "Question Bank" }]}
      />

      {/* Filters */}
      <DataCard>
        <div className="flex flex-col gap-3 border-b border-border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions…"
              className="h-9 w-full max-w-xs rounded-md border border-border bg-background px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/30"
            />
            <FilterSelect value={course} onChange={setCourse} options={courses} label="Course" />
            <FilterSelect value={type} onChange={setType} options={["All", "single", "multiple", "boolean"]} label="Type" labels={{ single: "Single", multiple: "Multiple", boolean: "True/False" }} />
            <FilterSelect value={status} onChange={setStatus} options={["All", "Active", "Draft"]} label="Status" />
          </div>
          <button
            onClick={() => setOpenCreate(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-gold px-3 text-xs font-semibold text-gold-foreground hover:bg-gold-deep hover:text-white"
          >
            + Add Question
          </button>
        </div>

        <Table>
          <THead>
            <th className="w-[180px]">Course</th>
            <th>Question</th>
            <th className="w-[140px]">Type</th>
            <th className="w-[110px]">Status</th>
            <th className="w-[60px] text-right">Actions</th>
          </THead>
          <TBody>
            {rows.map((q) => (
              <tr key={q.id} className="cursor-pointer" onClick={() => setPreview(q)}>
                <td className="text-xs text-muted-foreground">{q.course}</td>
                <td>
                  <div className="max-w-[520px] truncate text-sm font-medium text-foreground">{q.text}</div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">{q.id}</div>
                </td>
                <td><TypeBadge type={q.type} /></td>
                <td>
                  <StatusBadge tone={q.status === "Active" ? "success" : "neutral"}>{q.status}</StatusBadge>
                </td>
                <td className="text-right" onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem><Pencil className="mr-2 h-3.5 w-3.5" /> Edit</DropdownMenuItem>
                      <DropdownMenuItem><Copy className="mr-2 h-3.5 w-3.5" /> Duplicate</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-danger focus:text-danger"><Trash2 className="mr-2 h-3.5 w-3.5" /> Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="py-12 text-center text-sm text-muted-foreground">No questions match your filters.</td>
              </tr>
            )}
          </TBody>
        </Table>
        <Pagination total={rows.length} page={1} perPage={10} />
      </DataCard>

      <QuestionFormDrawer open={openCreate} onOpenChange={setOpenCreate} />
      <PreviewPanel question={preview} onClose={() => setPreview(null)} />
    </AdminLayout>
  );
}

function FilterSelect({
  value, onChange, options, label, labels,
}: {
  value: string; onChange: (v: string) => void; options: string[]; label: string;
  labels?: Record<string, string>;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 rounded-md border border-border bg-card px-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-gold/30"
      >
        {options.map(o => (
          <option key={o} value={o}>{labels?.[o] ?? o}</option>
        ))}
      </select>
    </div>
  );
}

function PreviewPanel({ question, onClose }: { question: Question | null; onClose: () => void }) {
  return (
    <Sheet open={!!question} onOpenChange={(v) => !v && onClose()}>
      <SheetContent side="right" className="w-full max-w-[560px] sm:max-w-[560px] flex flex-col gap-0 p-0">
        {question && (
          <>
            <div className="sticky top-0 z-10 border-b border-border bg-card px-6 py-4">
              <div className="flex items-center gap-2">
                <TypeBadge type={question.type} />
                <StatusBadge tone={question.status === "Active" ? "success" : "neutral"}>{question.status}</StatusBadge>
              </div>
              <SheetTitle className="mt-2 text-base font-semibold leading-snug">{question.text}</SheetTitle>
              <SheetDescription className="text-xs">{question.course} · {question.id}</SheetDescription>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              <div>
                <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Options</div>
                <div className="space-y-2">
                  {question.options.map((opt, i) => {
                    const isCorrect = question.correct.includes(i);
                    return (
                      <div
                        key={i}
                        className={cn(
                          "flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm",
                          isCorrect
                            ? "border-success/40 bg-success-soft/40 text-foreground"
                            : "border-border bg-card text-foreground",
                        )}
                      >
                        <span className={cn(
                          "grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[11px] font-semibold",
                          isCorrect ? "border-success bg-success text-white" : "border-border bg-background text-muted-foreground",
                        )}>
                          {isCorrect ? <Check className="h-3 w-3" /> : String.fromCharCode(65 + i)}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isCorrect && (
                          <span className="text-[11px] font-medium text-[oklch(0.45_0.15_155)]">Correct</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {question.explanation && (
                <div>
                  <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Explanation</div>
                  <div className="rounded-lg border border-border bg-secondary/40 px-3 py-2.5 text-sm leading-relaxed text-foreground">
                    {question.explanation}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
