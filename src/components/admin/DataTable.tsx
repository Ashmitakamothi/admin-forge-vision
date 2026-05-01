import { Search, SlidersHorizontal, Download } from "lucide-react";
import { cn } from "@/lib/utils";

export function TableToolbar({
  search = "Search…", filters, onCreate, createLabel = "Create",
}: {
  search?: string;
  filters?: React.ReactNode;
  onCreate?: () => void;
  createLabel?: string;
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder={search}
            className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
        </div>
        {filters}
      </div>
      <div className="flex items-center gap-2">
        <button className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-accent">
          <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
        </button>
        <button className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-accent">
          <Download className="h-3.5 w-3.5" /> Export
        </button>
        {onCreate && (
          <button onClick={onCreate} className="inline-flex h-9 items-center gap-1.5 rounded-md bg-gold px-3 text-xs font-semibold text-gold-foreground hover:bg-gold-deep hover:text-white">
            {createLabel}
          </button>
        )}
      </div>
    </div>
  );
}

export function DataCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-card shadow-card", className)}>
      {children}
    </div>
  );
}

export function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">{children}</table>
    </div>
  );
}

export function THead({ children }: { children: React.ReactNode }) {
  return (
    <thead className="border-b border-border bg-secondary/50">
      <tr className="[&>th]:px-4 [&>th]:py-2.5 [&>th]:text-left [&>th]:text-[11px] [&>th]:font-semibold [&>th]:uppercase [&>th]:tracking-wider [&>th]:text-muted-foreground">
        {children}
      </tr>
    </thead>
  );
}

export function TBody({ children }: { children: React.ReactNode }) {
  return (
    <tbody className="[&>tr]:border-b [&>tr]:border-border [&>tr:last-child]:border-0 [&>tr:hover]:bg-secondary/40 [&>tr>td]:px-4 [&>tr>td]:py-3 [&>tr>td]:align-middle">
      {children}
    </tbody>
  );
}

export function Pagination({ total = 0, page = 1, perPage = 10 }: { total?: number; page?: number; perPage?: number }) {
  const start = total === 0 ? 0 : (page - 1) * perPage + 1;
  const end = Math.min(page * perPage, total);
  return (
    <div className="flex items-center justify-between border-t border-border bg-card px-4 py-3 text-xs text-muted-foreground">
      <div>Showing <span className="font-medium text-foreground">{start}–{end}</span> of <span className="font-medium text-foreground">{total}</span></div>
      <div className="flex items-center gap-1">
        <button className="rounded-md border border-border px-2.5 py-1 hover:bg-accent">Previous</button>
        <button className="rounded-md border border-border px-2.5 py-1 bg-accent text-foreground">1</button>
        <button className="rounded-md border border-border px-2.5 py-1 hover:bg-accent">2</button>
        <button className="rounded-md border border-border px-2.5 py-1 hover:bg-accent">3</button>
        <button className="rounded-md border border-border px-2.5 py-1 hover:bg-accent">Next</button>
      </div>
    </div>
  );
}
