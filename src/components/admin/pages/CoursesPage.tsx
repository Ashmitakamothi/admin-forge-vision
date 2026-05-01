import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { CourseFormDrawer } from "@/components/admin/CourseFormDrawer";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  Rows3,
  Plus,
  Pencil,
  Eye,
  MoreHorizontal,
  GraduationCap,
  BookOpen,
  Clock,
  Award,
  Dumbbell,
  Copy,
  Archive,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type CourseStatus = "Published" | "Draft" | "Archived";

type Course = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  professor: string;
  sessions: number;
  duration: string;
  price: number;
  discount?: number;
  status: CourseStatus;
  practice: boolean;
  certificate: boolean;
  thumb: string; // gradient classes
};

const courses: Course[] = [
  { id: "C-2001", title: "Advanced Forex Trading", subtitle: "Master price action & swing structure", category: "Trading", professor: "Daniel Hughes", sessions: 24, duration: "18h 30m", price: 249, discount: 199, status: "Published", practice: true, certificate: true, thumb: "from-[oklch(0.85_0.08_75)] to-[oklch(0.93_0.05_60)]" },
  { id: "C-2002", title: "Crypto Fundamentals", subtitle: "Blockchain, wallets and on-chain analysis", category: "Crypto", professor: "Sara Lin", sessions: 18, duration: "12h 10m", price: 129, status: "Published", practice: true, certificate: true, thumb: "from-[oklch(0.86_0.08_240)] to-[oklch(0.94_0.04_220)]" },
  { id: "C-2003", title: "Technical Analysis Mastery", subtitle: "Chart patterns, indicators and systems", category: "Trading", professor: "Mark Owen", sessions: 22, duration: "16h 45m", price: 199, discount: 149, status: "Published", practice: true, certificate: true, thumb: "from-[oklch(0.87_0.08_155)] to-[oklch(0.94_0.04_150)]" },
  { id: "C-2004", title: "Risk Management 101", subtitle: "Position sizing & capital preservation", category: "Finance", professor: "Olivia Park", sessions: 12, duration: "7h 20m", price: 89, status: "Draft", practice: false, certificate: true, thumb: "from-[oklch(0.88_0.06_30)] to-[oklch(0.94_0.03_40)]" },
  { id: "C-2005", title: "Algorithmic Trading", subtitle: "Build, backtest and deploy strategies", category: "Trading", professor: "Ravi Mehta", sessions: 36, duration: "28h 00m", price: 499, discount: 399, status: "Published", practice: true, certificate: true, thumb: "from-[oklch(0.86_0.08_280)] to-[oklch(0.94_0.04_260)]" },
  { id: "C-2006", title: "Options & Derivatives", subtitle: "Greeks, spreads and volatility plays", category: "Finance", professor: "Hana Kim", sessions: 28, duration: "21h 15m", price: 349, status: "Archived", practice: false, certificate: false, thumb: "from-[oklch(0.9_0.02_258)] to-[oklch(0.95_0.01_258)]" },
];

const statusTone: Record<CourseStatus, "success" | "warning" | "neutral"> = {
  Published: "success",
  Draft: "warning",
  Archived: "neutral",
};

export function CoursesPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);

  const openCreate = () => {
    setEditing(null);
    setOpen(true);
  };
  const openEdit = (c: Course) => {
    setEditing(c);
    setOpen(true);
  };

  return (
    <AdminLayout>
      <PageHeader
        title="Courses"
        description="Manage your curated catalog — keep it focused, premium, high-signal."
        breadcrumbs={[{ label: "Learning" }, { label: "Courses" }]}
        actions={
          <button
            onClick={openCreate}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-gold px-3 text-xs font-semibold text-gold-foreground shadow-sm hover:bg-gold-deep hover:text-white"
          >
            <Plus className="h-3.5 w-3.5" /> Create Course
          </button>
        }
      />

      {/* Toolbar */}
      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-border bg-card p-3 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2">
          <div className="relative max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search courses…"
              className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/30"
            />
          </div>
          <button className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-accent">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
          </button>
        </div>
        <div className="inline-flex h-9 items-center rounded-md border border-border bg-card p-0.5">
          <button
            onClick={() => setView("grid")}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-[5px] px-2.5 text-xs font-medium transition-colors",
              view === "grid" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <LayoutGrid className="h-3.5 w-3.5" /> Grid
          </button>
          <button
            onClick={() => setView("list")}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-[5px] px-2.5 text-xs font-medium transition-colors",
              view === "list" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Rows3 className="h-3.5 w-3.5" /> List
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((c) => (
          <CourseCard key={c.id} course={c} onEdit={() => openEdit(c)} />
        ))}
      </div>

      <CourseFormDrawer open={open} onOpenChange={setOpen} initial={editing} />
    </AdminLayout>
  );
}

function CourseCard({ course, onEdit }: { course: Course; onEdit: () => void }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-[14px] border border-border bg-card shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.12)]">
      {/* Thumbnail */}
      <div className={cn("relative aspect-[16/9] w-full bg-gradient-to-br", course.thumb)}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center rounded-md bg-white/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground/80 backdrop-blur">
            {course.category}
          </span>
        </div>
        <div className="absolute right-3 top-3">
          <StatusBadge tone={statusTone[course.status]}>{course.status}</StatusBadge>
        </div>
        <div className="absolute bottom-3 left-3 text-[10px] font-medium text-foreground/70">{course.id}</div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-foreground">{course.title}</h3>
        <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{course.subtitle}</p>

        {/* Meta */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5" /> {course.professor}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" /> {course.sessions} Sessions
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {course.duration}
          </span>
        </div>

        {/* Feature chips */}
        <div className="mt-3 flex items-center gap-2">
          <FeatureChip icon={<Dumbbell className="h-3 w-3" />} label="Practice" enabled={course.practice} />
          <FeatureChip icon={<Award className="h-3 w-3" />} label="Certificate" enabled={course.certificate} />
        </div>

        <div className="my-4 h-px bg-border" />

        {/* Footer: price + actions */}
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            {course.discount ? (
              <>
                <span className="text-[15px] font-semibold tabular-nums text-foreground">${course.discount}</span>
                <span className="text-xs tabular-nums text-muted-foreground line-through">${course.price}</span>
              </>
            ) : (
              <span className="text-[15px] font-semibold tabular-nums text-foreground">${course.price}</span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={onEdit}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground hover:bg-accent"
            >
              <Pencil className="h-3.5 w-3.5" /> Edit
            </button>
            <button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-accent hover:text-foreground">
              <Eye className="h-3.5 w-3.5" />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-accent hover:text-foreground">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem><Copy className="mr-2 h-3.5 w-3.5" /> Duplicate</DropdownMenuItem>
                <DropdownMenuItem><Archive className="mr-2 h-3.5 w-3.5" /> Archive</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <Trash2 className="mr-2 h-3.5 w-3.5" /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureChip({ icon, label, enabled }: { icon: React.ReactNode; label: string; enabled: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium ring-1 ring-inset",
        enabled
          ? "bg-success-soft text-[oklch(0.45_0.15_155)] ring-[oklch(0.7_0.15_155/0.2)]"
          : "bg-secondary text-muted-foreground ring-border",
      )}
    >
      {icon} {label}
    </span>
  );
}
