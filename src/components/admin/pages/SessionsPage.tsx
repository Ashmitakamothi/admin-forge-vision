import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronDown,
  ChevronRight,
  GripVertical,
  MoreHorizontal,
  Plus,
  Pencil,
  Trash2,
  Copy,
  ArrowUpDown,
  PlayCircle,
  FileText,
  Paperclip,
  BookOpen,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LessonFormDrawer } from "@/components/admin/LessonFormDrawer";
import { SectionFormDrawer } from "@/components/admin/SectionFormDrawer";

type LessonType = "video" | "theory";
type Status = "active" | "draft";

interface Lesson {
  id: string;
  title: string;
  type: LessonType;
  duration: string;
  professor?: string;
  status: Status;
}

interface Section {
  id: string;
  no: number;
  name: string;
  description: string;
  resource?: string;
  status: Status;
  lessons: Lesson[];
}

const COURSES = [
  { id: "c1", name: "Advanced Financial Modeling" },
  { id: "c2", name: "Equity Research Bootcamp" },
  { id: "c3", name: "Derivatives & Risk Management" },
];

const INITIAL: Section[] = [
  {
    id: "s1",
    no: 1,
    name: "Foundations of Financial Modeling",
    description:
      "Establish the core concepts, Excel best practices, and modeling principles required for the rest of the course.",
    resource: "intro-handbook.pdf",
    status: "active",
    lessons: [
      { id: "l1", title: "Course welcome & orientation", type: "video", duration: "08:24", professor: "A. Mehta", status: "active" },
      { id: "l2", title: "Modeling principles & structure", type: "theory", duration: "12 min read", professor: "A. Mehta", status: "active" },
      { id: "l3", title: "Excel shortcuts every analyst needs", type: "video", duration: "21:10", professor: "A. Mehta", status: "active" },
    ],
  },
  {
    id: "s2",
    no: 2,
    name: "Three-Statement Model Build",
    description:
      "Hands-on construction of a fully linked income statement, balance sheet, and cash flow statement.",
    status: "active",
    lessons: [
      { id: "l4", title: "Revenue build & assumptions", type: "video", duration: "26:42", professor: "R. Kapoor", status: "active" },
      { id: "l5", title: "Operating expense schedule", type: "video", duration: "19:08", professor: "R. Kapoor", status: "active" },
      { id: "l6", title: "Working capital deep dive", type: "theory", duration: "9 min read", status: "draft" },
    ],
  },
  {
    id: "s3",
    no: 3,
    name: "Valuation & Sensitivity",
    description: "Apply DCF, comparable companies, and precedent transactions to value a real company.",
    status: "draft",
    lessons: [
      { id: "l7", title: "DCF intuition & WACC build", type: "video", duration: "31:55", professor: "S. Iyer", status: "draft" },
    ],
  },
];

export function SessionsPage() {
  const [courseId, setCourseId] = useState("c1");
  const [sections, setSections] = useState<Section[]>(INITIAL);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ s1: true });
  const [lessonDrawer, setLessonDrawer] = useState<{ open: boolean; sectionId?: string; lesson?: Lesson }>({ open: false });
  const [sectionDrawer, setSectionDrawer] = useState<{ open: boolean; section?: Section }>({ open: false });

  const toggle = (id: string) => setExpanded((p) => ({ ...p, [id]: !p[id] }));

  const totalLessons = sections.reduce((a, s) => a + s.lessons.length, 0);

  return (
    <AdminLayout>
      <PageHeader
        title="Course Sessions"
        description="Build your course curriculum with sections and lessons."
        breadcrumbs={[{ label: "Sessions" }]}
        actions={
          <>
            <Button variant="outline" size="sm">
              <ArrowUpDown className="h-4 w-4" />
              Reorder
            </Button>
            <Button size="sm" variant="gold" onClick={() => setSectionDrawer({ open: true })}>
              <Plus className="h-4 w-4" />
              Add Section
            </Button>
          </>
        }
      />

      {/* Course selector + summary */}
      <div className="mb-5 flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-card md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary text-muted-foreground">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Editing curriculum for
            </div>
            <Select value={courseId} onValueChange={setCourseId}>
              <SelectTrigger className="mt-0.5 h-8 w-[280px] border-0 px-0 text-base font-semibold shadow-none focus:ring-0">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {COURSES.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <Stat icon={<Layers className="h-4 w-4" />} label="Sections" value={sections.length} />
          <div className="h-8 w-px bg-border" />
          <Stat icon={<PlayCircle className="h-4 w-4" />} label="Lessons" value={totalLessons} />
          <div className="h-8 w-px bg-border" />
          <Stat icon={<FileText className="h-4 w-4" />} label="Drafts" value={sections.filter((s) => s.status === "draft").length} />
        </div>
      </div>

      {/* Curriculum */}
      {sections.length === 0 ? (
        <EmptyState onAdd={() => setSectionDrawer({ open: true })} />
      ) : (
        <div className="space-y-4">
          {sections.map((section) => (
            <SectionCard
              key={section.id}
              section={section}
              expanded={!!expanded[section.id]}
              onToggle={() => toggle(section.id)}
              onEdit={() => setSectionDrawer({ open: true, section })}
              onDelete={() => setSections((s) => s.filter((x) => x.id !== section.id))}
              onAddLesson={() => setLessonDrawer({ open: true, sectionId: section.id })}
              onEditLesson={(lesson) => setLessonDrawer({ open: true, sectionId: section.id, lesson })}
              onDeleteLesson={(lessonId) =>
                setSections((all) =>
                  all.map((s) =>
                    s.id === section.id ? { ...s, lessons: s.lessons.filter((l) => l.id !== lessonId) } : s,
                  ),
                )
              }
            />
          ))}

          <button
            onClick={() => setSectionDrawer({ open: true })}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-card/50 px-4 py-4 text-sm font-medium text-muted-foreground transition-colors hover:border-gold hover:bg-gold-soft/40 hover:text-gold-deep"
          >
            <Plus className="h-4 w-4" />
            Add Section
          </button>
        </div>
      )}

      <LessonFormDrawer
        open={lessonDrawer.open}
        lesson={lessonDrawer.lesson}
        onOpenChange={(open) => setLessonDrawer((p) => ({ ...p, open }))}
      />
      <SectionFormDrawer
        open={sectionDrawer.open}
        section={sectionDrawer.section}
        courses={COURSES}
        onOpenChange={(open) => setSectionDrawer((p) => ({ ...p, open }))}
      />
    </AdminLayout>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground">{icon}</span>
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold tabular-nums text-foreground">{value}</span>
    </div>
  );
}

function SectionCard({
  section,
  expanded,
  onToggle,
  onEdit,
  onDelete,
  onAddLesson,
  onEditLesson,
  onDeleteLesson,
}: {
  section: Section;
  expanded: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onAddLesson: () => void;
  onEditLesson: (l: Lesson) => void;
  onDeleteLesson: (id: string) => void;
}) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-card transition-shadow hover:shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3.5">
        <button
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary"
          aria-label="Drag to reorder"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <button
          onClick={onToggle}
          className="flex flex-1 items-center gap-3 text-left"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground">
            {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </span>
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              Section {section.no}
            </span>
            <span className="truncate text-sm font-semibold text-foreground">{section.name}</span>
          </div>
        </button>

        <div className="hidden items-center gap-1.5 text-xs text-muted-foreground md:flex">
          <PlayCircle className="h-3.5 w-3.5" />
          <span className="tabular-nums">{section.lessons.length} lessons</span>
        </div>

        <StatusBadge tone={section.status === "active" ? "success" : "neutral"}>
          {section.status === "active" ? "Active" : "Draft"}
        </StatusBadge>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem onClick={onEdit}>
              <Pencil className="h-4 w-4" /> Edit Section
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ArrowUpDown className="h-4 w-4" /> Reorder
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onDelete} className="text-destructive focus:text-destructive">
              <Trash2 className="h-4 w-4" /> Delete Section
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Body */}
      {expanded && (
        <div className="border-t bg-background/40">
          <div className="grid gap-4 px-4 pb-2 pt-4 md:grid-cols-[1fr_auto] md:items-start">
            <p className="text-sm leading-relaxed text-muted-foreground">{section.description}</p>
            {section.resource && (
              <div className="flex items-center gap-2 rounded-md border bg-card px-2.5 py-1.5 text-xs text-foreground">
                <Paperclip className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-medium">{section.resource}</span>
              </div>
            )}
          </div>

          {/* Lessons */}
          <div className="relative px-4 pb-4 pt-2">
            <div className="ml-[14px] border-l border-dashed border-border pl-5">
              <div className="space-y-2">
                {section.lessons.map((lesson) => (
                  <LessonRow
                    key={lesson.id}
                    lesson={lesson}
                    onEdit={() => onEditLesson(lesson)}
                    onDelete={() => onDeleteLesson(lesson.id)}
                  />
                ))}
                {section.lessons.length === 0 && (
                  <div className="rounded-lg border border-dashed bg-card px-4 py-6 text-center text-sm text-muted-foreground">
                    No lessons in this section yet.
                  </div>
                )}
              </div>

              <button
                onClick={onAddLesson}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-gold-deep hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Lesson
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LessonRow({
  lesson,
  onEdit,
  onDelete,
}: {
  lesson: Lesson;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const isVideo = lesson.type === "video";
  return (
    <div className="group flex items-center gap-3 rounded-lg border bg-card px-3 py-2.5 transition-colors hover:border-foreground/20 hover:bg-secondary/40">
      <button
        className="flex h-6 w-6 shrink-0 items-center justify-center text-muted-foreground opacity-60 hover:opacity-100"
        aria-label="Drag lesson"
      >
        <GripVertical className="h-3.5 w-3.5" />
      </button>

      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
          isVideo
            ? "bg-info-soft text-[oklch(0.45_0.13_240)]"
            : "bg-secondary text-muted-foreground",
        )}
      >
        {isVideo ? <PlayCircle className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium text-foreground">{lesson.title}</span>
          <span
            className={cn(
              "shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide",
              isVideo
                ? "bg-info-soft text-[oklch(0.45_0.13_240)]"
                : "bg-secondary text-muted-foreground",
            )}
          >
            {isVideo ? "Video" : "Theory"}
          </span>
        </div>
        <div className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="tabular-nums">{lesson.duration}</span>
          {lesson.professor && (
            <>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span>{lesson.professor}</span>
            </>
          )}
        </div>
      </div>

      <StatusBadge tone={lesson.status === "active" ? "success" : "neutral"}>
        {lesson.status === "active" ? "Active" : "Draft"}
      </StatusBadge>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground opacity-0 group-hover:opacity-100 data-[state=open]:opacity-100"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem onClick={onEdit}>
            <Pencil className="h-4 w-4" /> Edit
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Copy className="h-4 w-4" /> Duplicate
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onDelete} className="text-destructive focus:text-destructive">
            <Trash2 className="h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="rounded-xl border border-dashed bg-card px-6 py-20 text-center shadow-card">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-soft text-gold-deep">
        <Layers className="h-7 w-7" />
      </div>
      <h3 className="text-base font-semibold text-foreground">Start building your course structure</h3>
      <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
        Organize your curriculum into sections, then add video and theory lessons inside each one.
      </p>
      <Button variant="gold" className="mt-5" onClick={onAdd}>
        <Plus className="h-4 w-4" />
        Add First Section
      </Button>
    </div>
  );
}
