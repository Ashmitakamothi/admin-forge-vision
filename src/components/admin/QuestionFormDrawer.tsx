import { useEffect, useState } from "react";
import {
  Sheet, SheetContent, SheetTitle, SheetDescription,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { GripVertical, Plus, Trash2, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type QType = "single" | "multiple" | "boolean";

const TYPE_OPTIONS: { value: QType; label: string; hint: string }[] = [
  { value: "single",   label: "Single Choice",    hint: "One correct answer" },
  { value: "multiple", label: "Multiple Choice",  hint: "One or more correct" },
  { value: "boolean",  label: "True / False",     hint: "Two fixed options" },
];

export function QuestionFormDrawer({
  open, onOpenChange,
}: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [type, setType] = useState<QType>("single");
  const [options, setOptions] = useState<string[]>(["", "", "", ""]);
  const [correct, setCorrect] = useState<number[]>([]);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (type === "boolean") {
      setOptions(["True", "False"]);
      setCorrect([]);
    } else if (options.length < 2 || (options[0] === "True" && options[1] === "False")) {
      setOptions(["", "", "", ""]);
      setCorrect([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const toggleCorrect = (idx: number) => {
    if (type === "multiple") {
      setCorrect(correct.includes(idx) ? correct.filter(i => i !== idx) : [...correct, idx]);
    } else {
      setCorrect([idx]);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full max-w-[680px] sm:max-w-[680px] flex flex-col gap-0 p-0"
      >
        {/* Sticky header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-card px-6 py-4">
          <div className="min-w-0">
            <SheetTitle className="text-lg">Add Question</SheetTitle>
            <SheetDescription className="text-xs">Create a question for the question bank.</SheetDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button variant="gold" size="sm">Save Question</Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* SECTION 1 — BASIC */}
          <Section title="Basic" subtitle="Course and question text">
            <div className="grid grid-cols-1 gap-4">
              <Field label="Course">
                <select className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm">
                  <option>Advanced Forex Trading</option>
                  <option>Crypto Fundamentals</option>
                  <option>Technical Analysis Mastery</option>
                  <option>Algorithmic Trading</option>
                </select>
              </Field>
              <Field label="Question">
                <Textarea rows={3} placeholder="Type your question…" />
              </Field>
            </div>
          </Section>

          {/* SECTION 2 — TYPE */}
          <Section title="Question Type" subtitle="Determines how options behave">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {TYPE_OPTIONS.map(o => (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => setType(o.value)}
                  className={cn(
                    "rounded-xl border px-3 py-3 text-left transition-colors",
                    type === o.value
                      ? "border-gold bg-gold-soft/40 ring-1 ring-gold/30"
                      : "border-border bg-card hover:bg-secondary/60",
                  )}
                >
                  <div className="text-sm font-semibold text-foreground">{o.label}</div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">{o.hint}</div>
                </button>
              ))}
            </div>
          </Section>

          {/* SECTION 3 + 4 — OPTIONS & ANSWER */}
          <Section title="Options & Correct Answer" subtitle="Mark which option(s) are correct">
            <div className="space-y-2">
              {options.map((opt, idx) => {
                const isCorrect = correct.includes(idx);
                const disabled = type === "boolean";
                return (
                  <div
                    key={idx}
                    className={cn(
                      "group flex items-center gap-2 rounded-lg border bg-card px-2.5 py-2 transition-colors",
                      isCorrect ? "border-success/40 bg-success-soft/40" : "border-border",
                    )}
                  >
                    <button
                      type="button"
                      className="cursor-grab text-muted-foreground/60 hover:text-muted-foreground"
                      tabIndex={-1}
                    >
                      <GripVertical className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCorrect(idx)}
                      className={cn(
                        "grid h-5 w-5 shrink-0 place-items-center border transition-colors",
                        type === "multiple" ? "rounded-[4px]" : "rounded-full",
                        isCorrect
                          ? "border-success bg-success text-white"
                          : "border-border bg-background text-transparent hover:border-foreground/40",
                      )}
                      aria-label="Mark correct"
                    >
                      <Check className="h-3 w-3" />
                    </button>

                    <Input
                      value={opt}
                      onChange={(e) => {
                        const next = [...options];
                        next[idx] = e.target.value;
                        setOptions(next);
                      }}
                      disabled={disabled}
                      placeholder={`Option ${idx + 1}`}
                      className="h-8 border-0 bg-transparent px-2 shadow-none focus-visible:ring-0"
                    />

                    {!disabled && (
                      <button
                        type="button"
                        onClick={() => {
                          setOptions(options.filter((_, i) => i !== idx));
                          setCorrect(correct.filter(i => i !== idx).map(i => (i > idx ? i - 1 : i)));
                        }}
                        className="rounded-md p-1.5 text-muted-foreground opacity-0 transition-opacity hover:bg-secondary hover:text-danger group-hover:opacity-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {type !== "boolean" && (
              <button
                type="button"
                onClick={() => setOptions([...options, ""])}
                className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-dashed border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-foreground/30 hover:text-foreground"
              >
                <Plus className="h-3.5 w-3.5" /> Add option
              </button>
            )}

            {correct.length === 0 && (
              <p className="mt-3 text-[11px] text-danger">Select at least one correct answer.</p>
            )}
          </Section>

          {/* SECTION 5 — DESCRIPTION */}
          <Section title="Explanation" subtitle="Optional — shown after submission">
            <Textarea rows={3} placeholder="Add an explanation for the correct answer…" />
          </Section>

          {/* SECTION 6 — STATUS */}
          <Section title="Status">
            <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2.5">
              <div>
                <div className="text-sm font-medium text-foreground">{active ? "Active" : "Draft"}</div>
                <div className="text-[11px] text-muted-foreground">
                  {active ? "Available to be picked into exams." : "Hidden from exam selection."}
                </div>
              </div>
              <Switch checked={active} onCheckedChange={setActive} />
            </div>
          </Section>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-2.5">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {subtitle && <p className="text-[11px] text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </section>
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
