import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { DataCard, Table, THead, TBody, Pagination } from "@/components/admin/DataTable";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MoreHorizontal, Search, SlidersHorizontal, Download, X, ChevronRight } from "lucide-react";

const users = [
  { n: "Priya Mehta", e: "priya@amberon.io", c: "India", k: "warning", co: 3, s: "success" },
  { n: "John Carter", e: "john.c@mail.com", c: "USA", k: "success", co: 5, s: "success" },
  { n: "Aiko Tanaka", e: "aiko.t@mail.jp", c: "Japan", k: "success", co: 2, s: "success" },
  { n: "Luca Rossi", e: "luca.r@mail.it", c: "Italy", k: "neutral", co: 0, s: "warning" },
  { n: "Sara Khan", e: "sara.k@mail.ae", c: "UAE", k: "warning", co: 1, s: "success" },
  { n: "Marco Bellini", e: "m.bellini@mail.com", c: "Brazil", k: "danger", co: 0, s: "danger" },
  { n: "Hana Sato", e: "hana@mail.jp", c: "Japan", k: "success", co: 4, s: "success" },
  { n: "Yusuf Ali", e: "yusuf@mail.com", c: "Egypt", k: "warning", co: 2, s: "success" },
];

type FilterKey = "kyc" | "country" | "course" | "status";
type Filters = Record<FilterKey, string | null>;

const FILTER_GROUPS: { key: FilterKey; label: string; options: string[] }[] = [
  { key: "kyc", label: "KYC Status", options: ["Verified", "Pending", "Rejected", "Not Submitted"] },
  { key: "country", label: "Country", options: ["India", "USA", "Japan", "UAE", "Italy", "Brazil", "Egypt"] },
  { key: "course", label: "Course", options: ["Foundation", "Advanced", "Pro Trader", "Mentorship"] },
  { key: "status", label: "Status", options: ["Active", "Inactive", "Blocked"] },
];

export function UsersPage() {
  const [filters, setFilters] = useState<Filters>({ kyc: null, country: null, course: null, status: null });
  const [openGroup, setOpenGroup] = useState<FilterKey | null>(null);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const activeCount = Object.values(filters).filter(Boolean).length;
  const setFilter = (k: FilterKey, v: string | null) => setFilters((f) => ({ ...f, [k]: v }));
  const reset = () => setFilters({ kyc: null, country: null, course: null, status: null });

  return (
    <AdminLayout>
      {/* HEADER */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="mb-1.5 flex items-center gap-1 text-xs text-muted-foreground">
            <span>User Management</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">Users</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Users</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage learners, KYC status, and account access
          </p>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight tabular-nums text-foreground">24,892</span>
            <span className="text-xs font-medium text-muted-foreground">Total Registered Users</span>
          </div>
        </div>
        <button className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-gold px-4 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold-deep hover:text-white">
          + Invite User
        </button>
      </div>

      <DataCard>
        {/* FLAT FILTER BAR */}
        <div className="flex flex-col gap-3 border-b border-border bg-card px-4 py-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full max-w-[460px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                placeholder="Search users by name, email…"
                className="h-10 w-full rounded-[10px] border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/20 focus:ring-2 focus:ring-gold/20"
              />
            </div>

            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <button className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-border bg-background px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent">
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeCount > 0 && (
                    <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground px-1.5 text-[10px] font-semibold text-background">
                      {activeCount}
                    </span>
                  )}
                </button>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-72 p-0">
                <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
                  <span className="text-sm font-semibold">Filters</span>
                  <button
                    onClick={reset}
                    className="text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    Reset
                  </button>
                </div>
                <div className="p-2">
                  {FILTER_GROUPS.map((g) => {
                    const open = openGroup === g.key;
                    const value = filters[g.key];
                    return (
                      <div key={g.key} className="rounded-md">
                        <button
                          onClick={() => setOpenGroup(open ? null : g.key)}
                          className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-sm hover:bg-accent"
                        >
                          <span className="font-medium">{g.label}</span>
                          <span className="flex items-center gap-1.5">
                            {value && <span className="text-xs text-muted-foreground">{value}</span>}
                            <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${open ? "rotate-90" : ""}`} />
                          </span>
                        </button>
                        {open && (
                          <div className="mb-1 ml-2 mt-1 flex flex-col gap-0.5 border-l border-border pl-2">
                            {g.options.map((opt) => (
                              <button
                                key={opt}
                                onClick={() => setFilter(g.key, value === opt ? null : opt)}
                                className={`rounded-md px-2 py-1.5 text-left text-xs hover:bg-accent ${value === opt ? "bg-accent font-semibold text-foreground" : "text-muted-foreground"}`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </PopoverContent>
            </Popover>

            {/* Active chips */}
            <div className="flex flex-1 flex-wrap items-center gap-1.5">
              {FILTER_GROUPS.map((g) => {
                const v = filters[g.key];
                if (!v) return null;
                return (
                  <span
                    key={g.key}
                    className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    <span className="text-muted-foreground">{g.label}:</span> {v}
                    <button
                      onClick={() => setFilter(g.key, null)}
                      className="ml-0.5 rounded-full p-0.5 hover:bg-background"
                      aria-label={`Remove ${g.label} filter`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                );
              })}
            </div>

            <button className="inline-flex h-10 items-center gap-1.5 rounded-[10px] px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              <Download className="h-4 w-4" /> Export
            </button>
          </div>
        </div>

        <Table>
          <THead>
            <th><input type="checkbox" className="rounded border-border" /></th>
            <th>Name</th><th>Email</th><th>Country</th><th>KYC</th><th>Courses</th><th>Status</th><th></th>
          </THead>
          <TBody>
            {users.map((u, i) => (
              <tr key={i}>
                <td><input type="checkbox" className="rounded border-border" /></td>
                <td>
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold">{u.n.split(" ").map(s => s[0]).join("")}</div>
                    <div>
                      <div className="font-medium leading-tight">{u.n}</div>
                      <div className="text-[11px] text-muted-foreground leading-tight">ID #{1000 + i}</div>
                    </div>
                  </div>
                </td>
                <td className="text-muted-foreground">{u.e}</td>
                <td>{u.c}</td>
                <td><StatusBadge tone={u.k as any}>{u.k === "success" ? "Verified" : u.k === "warning" ? "Pending" : u.k === "danger" ? "Rejected" : "Not Submitted"}</StatusBadge></td>
                <td className="tabular-nums font-semibold">{u.co}</td>
                <td><StatusBadge tone={u.s as any}>{u.s === "success" ? "Active" : u.s === "warning" ? "Inactive" : "Blocked"}</StatusBadge></td>
                <td>
                  <button className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </TBody>
        </Table>
        <Pagination total={24892} />
      </DataCard>
    </AdminLayout>
  );
}
