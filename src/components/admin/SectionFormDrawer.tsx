import { useEffect, useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Upload } from "lucide-react";

interface Section {
  id: string;
  no: number;
  name: string;
  description: string;
  status: "active" | "draft";
}

export function SectionFormDrawer({
  open,
  onOpenChange,
  section,
  courses,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  section?: Section;
  courses: { id: string; name: string }[];
}) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (open) {
      setName(section?.name ?? "");
      setDesc(section?.description ?? "");
      setActive((section?.status ?? "active") === "active");
    }
  }, [open, section]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-lg">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-background px-6 py-4">
          <SheetHeader className="space-y-0.5 text-left">
            <SheetTitle className="text-base">
              {section ? "Edit Section" : "Create Section"}
            </SheetTitle>
            <SheetDescription className="text-xs">
              Sections group related lessons together.
            </SheetDescription>
          </SheetHeader>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button variant="gold" size="sm">Save Section</Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <Field label="Course">
            <Select defaultValue={courses[0]?.id}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {courses.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Section Name">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Foundations of Financial Modeling"
            />
          </Field>

          <Field label="Description">
            <Textarea
              rows={4}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Brief description of what this section covers…"
            />
          </Field>

          <Field label="Resource (optional)">
            <div className="flex items-center justify-center gap-2 rounded-md border border-dashed bg-secondary/30 px-4 py-6 text-sm text-muted-foreground">
              <Upload className="h-4 w-4" />
              Upload PDF or attach a link
            </div>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Section Order">
              <Input type="number" defaultValue={section?.no ?? 1} />
            </Field>
            <div className="flex items-end">
              <div className="flex w-full items-center justify-between rounded-md border bg-card p-3">
                <div>
                  <div className="text-sm font-medium">Status</div>
                  <div className="text-xs text-muted-foreground">{active ? "Active" : "Draft"}</div>
                </div>
                <Switch checked={active} onCheckedChange={setActive} />
              </div>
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
