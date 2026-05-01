import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload, Link2, Plus, X } from "lucide-react";

interface Lesson {
  id: string;
  title: string;
  type: "video" | "theory";
  duration: string;
  professor?: string;
  status: "active" | "draft";
}

export function LessonFormDrawer({
  open,
  onOpenChange,
  lesson,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  lesson?: Lesson;
}) {
  const [type, setType] = useState<"video" | "theory">("video");
  const [active, setActive] = useState(true);
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (open) {
      setType(lesson?.type ?? "video");
      setActive((lesson?.status ?? "active") === "active");
      setTitle(lesson?.title ?? "");
    }
  }, [open, lesson]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-xl"
      >
        {/* Sticky header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-background px-6 py-4">
          <SheetHeader className="space-y-0.5 text-left">
            <SheetTitle className="text-base">
              {lesson ? "Edit Lesson" : "Create Lesson"}
            </SheetTitle>
            <SheetDescription className="text-xs">
              Configure lesson content, metadata, and visibility.
            </SheetDescription>
          </SheetHeader>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button variant="gold" size="sm">
              Save Lesson
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="mb-5 grid w-full grid-cols-4">
              <TabsTrigger value="basic">Basic</TabsTrigger>
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="meta">Meta</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>

            {/* Basic */}
            <TabsContent value="basic" className="mt-0 space-y-4">
              <Field label="Course">
                <Select defaultValue="c1">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="c1">Advanced Financial Modeling</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Section">
                <Select defaultValue="s1">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="s1">Section 1 — Foundations</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Lesson Title">
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Modeling principles & structure"
                />
              </Field>
              <Field label="Lesson Type">
                <div className="grid grid-cols-2 gap-2">
                  {(["video", "theory"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={
                        "rounded-md border px-3 py-2.5 text-left text-sm transition-colors " +
                        (type === t
                          ? "border-gold bg-gold-soft/40 text-gold-deep"
                          : "border-input hover:bg-secondary")
                      }
                    >
                      <div className="font-medium capitalize">{t}</div>
                      <div className="text-xs text-muted-foreground">
                        {t === "video" ? "Upload or link a video" : "Rich text reading"}
                      </div>
                    </button>
                  ))}
                </div>
              </Field>
            </TabsContent>

            {/* Content */}
            <TabsContent value="content" className="mt-0 space-y-4">
              <Field label="Description">
                <Textarea rows={3} placeholder="Short summary of this lesson…" />
              </Field>

              {type === "video" ? (
                <>
                  <Field label="Video Upload">
                    <div className="flex items-center justify-center gap-2 rounded-md border border-dashed bg-secondary/30 px-4 py-8 text-sm text-muted-foreground">
                      <Upload className="h-4 w-4" />
                      Drag & drop video or <span className="font-medium text-foreground">browse</span>
                    </div>
                  </Field>
                  <Field label="Or paste video URL">
                    <Input placeholder="https://…" />
                  </Field>
                </>
              ) : (
                <Field label="Lesson Content">
                  <Textarea rows={10} placeholder="Write the theory content here…" />
                </Field>
              )}
            </TabsContent>

            {/* Meta */}
            <TabsContent value="meta" className="mt-0 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Duration">
                  <Input placeholder="e.g. 12:30 or 8 min read" />
                </Field>
                <Field label="Professor (optional)">
                  <Input placeholder="e.g. A. Mehta" />
                </Field>
              </div>
            </TabsContent>

            {/* Resources */}
            <TabsContent value="resources" className="mt-0 space-y-4">
              <Field label="PDF / File">
                <div className="flex items-center justify-center gap-2 rounded-md border border-dashed bg-secondary/30 px-4 py-6 text-sm text-muted-foreground">
                  <Upload className="h-4 w-4" />
                  Upload a PDF
                </div>
              </Field>
              <Field label="External Links">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Link2 className="h-4 w-4 text-muted-foreground" />
                    <Input placeholder="https://…" />
                    <Button variant="ghost" size="icon" className="h-9 w-9">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4" />
                    Add Link
                  </Button>
                </div>
              </Field>
            </TabsContent>
          </Tabs>

          {/* Status — always visible */}
          <div className="mt-6 flex items-center justify-between rounded-lg border bg-card p-4">
            <div>
              <div className="text-sm font-medium">Lesson Status</div>
              <div className="text-xs text-muted-foreground">
                {active ? "Visible to students" : "Hidden — saved as draft"}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{active ? "Active" : "Draft"}</span>
              <Switch checked={active} onCheckedChange={setActive} />
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}
