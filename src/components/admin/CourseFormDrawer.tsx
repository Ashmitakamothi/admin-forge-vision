import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Upload, ImageIcon, Save, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function CourseFormDrawer({
  open,
  onOpenChange,
  initial,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initial?: { title: string; subtitle: string; price: number; discount?: number } | null;
}) {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [discount, setDiscount] = useState<number | "">("");
  const [thumb, setThumb] = useState<string | null>(null);

  const [certEnabled, setCertEnabled] = useState(true);
  const [practiceEnabled, setPracticeEnabled] = useState(true);
  const [sequenceLock, setSequenceLock] = useState(false);

  useEffect(() => {
    if (open) {
      setTitle(initial?.title ?? "");
      setSubtitle(initial?.subtitle ?? "");
      setPrice(initial?.price ?? "");
      setDiscount(initial?.discount ?? "");
      setThumb(null);
    }
  }, [open, initial]);

  const onThumbChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setThumb(URL.createObjectURL(f));
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-2xl"
      >
        {/* Sticky header with Save */}
        <div className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
          <div>
            <SheetHeader className="space-y-1 text-left">
              <SheetTitle className="text-lg">{initial ? "Edit Course" : "Create Course"}</SheetTitle>
              <SheetDescription className="text-xs">
                Configure metadata, pricing and learning settings.
              </SheetDescription>
            </SheetHeader>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenChange(false)}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-accent"
            >
              <X className="h-3.5 w-3.5" /> Cancel
            </button>
            <button className="inline-flex h-9 items-center gap-1.5 rounded-md bg-gold px-3 text-xs font-semibold text-gold-foreground shadow-sm hover:bg-gold-deep hover:text-white">
              <Save className="h-3.5 w-3.5" /> Save Course
            </button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="basic" className="flex min-h-0 flex-1 flex-col">
          <div className="border-b border-border bg-card px-6 pt-3">
            <TabsList className="h-9 bg-secondary">
              <TabsTrigger value="basic" className="text-xs">Basic Info</TabsTrigger>
              <TabsTrigger value="pricing" className="text-xs">Pricing</TabsTrigger>
              <TabsTrigger value="exam" className="text-xs">Exam</TabsTrigger>
              <TabsTrigger value="certificate" className="text-xs">Certificate</TabsTrigger>
              <TabsTrigger value="practice" className="text-xs">Practice</TabsTrigger>
            </TabsList>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto bg-background px-6 py-6">
            {/* BASIC */}
            <TabsContent value="basic" className="mt-0 space-y-6">
              <Section title="Course details" desc="Identity & description shown on the catalog.">
                <Field label="Title" full>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Advanced Forex Trading" />
                </Field>
                <Field label="Subtitle" full>
                  <Input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Short tagline" />
                </Field>
                <Field label="Professor">
                  <Input placeholder="Select professor" />
                </Field>
                <Field label="Duration">
                  <Input placeholder="e.g. 18h 30m" />
                </Field>
                <Field label="Description" full>
                  <Textarea rows={4} placeholder="Describe what learners will master…" />
                </Field>
              </Section>

              <Section title="Media" desc="Thumbnail (16:9) and intro video.">
                <div className="col-span-full grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Uploader label="Thumbnail" preview={thumb} onChange={onThumbChange} aspect="16/9" />
                  <Uploader label="Intro video" onChange={() => {}} aspect="16/9" video />
                </div>
              </Section>
            </TabsContent>

            {/* PRICING */}
            <TabsContent value="pricing" className="mt-0">
              <Section title="Pricing" desc="Standard price and optional discount.">
                <Field label="Price (USD)">
                  <PriceInput value={price} onChange={setPrice} />
                </Field>
                <Field label="Discount price (USD)">
                  <PriceInput value={discount} onChange={setDiscount} />
                </Field>
                <Field label="Retry price (USD)">
                  <PriceInput value={""} onChange={() => {}} />
                </Field>
              </Section>
            </TabsContent>

            {/* EXAM */}
            <TabsContent value="exam" className="mt-0">
              <Section title="Exam settings" desc="Define how the final exam behaves.">
                <Field label="Passing percentage">
                  <Input type="number" placeholder="70" />
                </Field>
                <Field label="Exam duration (minutes)">
                  <Input type="number" placeholder="60" />
                </Field>
                <Field label="Exam instructions" full>
                  <Textarea rows={4} placeholder="Rules, tips, and what to expect…" />
                </Field>
              </Section>
            </TabsContent>

            {/* CERTIFICATE */}
            <TabsContent value="certificate" className="mt-0">
              <Section title="Certificate" desc="Issued on successful completion.">
                <ToggleRow
                  label="Enable certificate"
                  desc="Generate a certificate when the learner passes."
                  checked={certEnabled}
                  onCheckedChange={setCertEnabled}
                />
                <Field label="Certificate template" full>
                  <select className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm">
                    <option>Default — Amberon Standard</option>
                    <option>Premium Gold</option>
                    <option>Minimal</option>
                  </select>
                </Field>
              </Section>
            </TabsContent>

            {/* PRACTICE */}
            <TabsContent value="practice" className="mt-0">
              <Section title="Practice" desc="Reward learners with practice tokens.">
                <ToggleRow
                  label="Enable practice"
                  desc="Unlock practice exercises after the course."
                  checked={practiceEnabled}
                  onCheckedChange={setPracticeEnabled}
                />
                <Field label="Claimable amount (tokens)">
                  <Input type="number" placeholder="100" />
                </Field>
                <ToggleRow
                  label="Sequence lock"
                  desc="Force learners to complete sessions in order."
                  checked={sequenceLock}
                  onCheckedChange={setSequenceLock}
                />
              </Section>
            </TabsContent>
          </div>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}

function Section({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-card">
      <header className="mb-4 border-b border-border pb-3">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {desc && <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>}
      </header>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{children}</div>
    </section>
  );
}

function Field({ label, full, children }: { label: string; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn("space-y-1.5", full && "md:col-span-2")}>
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function ToggleRow({
  label,
  desc,
  checked,
  onCheckedChange,
}: {
  label: string;
  desc?: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <div className="md:col-span-2 flex items-start justify-between rounded-lg border border-border bg-background p-3">
      <div className="pr-4">
        <div className="text-sm font-medium text-foreground">{label}</div>
        {desc && <div className="mt-0.5 text-xs text-muted-foreground">{desc}</div>}
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

function PriceInput({ value, onChange }: { value: number | ""; onChange: (v: number | "") => void }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">$</span>
      <Input
        type="number"
        inputMode="decimal"
        className="pl-7 tabular-nums"
        value={value}
        onChange={(e) => {
          const v = e.target.value;
          onChange(v === "" ? "" : Number(v));
        }}
        placeholder="0.00"
      />
    </div>
  );
}

function Uploader({
  label,
  preview,
  onChange,
  aspect = "16/9",
  video,
}: {
  label: string;
  preview?: string | null;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  aspect?: string;
  video?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      <label
        className="group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-background transition-colors hover:border-gold/60 hover:bg-gold-soft/30"
        style={{ aspectRatio: aspect }}
      >
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-1.5 text-center text-xs text-muted-foreground">
            {video ? <Upload className="h-5 w-5" /> : <ImageIcon className="h-5 w-5" />}
            <span>{video ? "Upload intro video" : "Upload thumbnail"}</span>
            <span className="text-[10px]">PNG, JPG up to 5MB</span>
          </div>
        )}
        <input
          type="file"
          accept={video ? "video/*" : "image/*"}
          className="hidden"
          onChange={onChange}
        />
      </label>
    </div>
  );
}
