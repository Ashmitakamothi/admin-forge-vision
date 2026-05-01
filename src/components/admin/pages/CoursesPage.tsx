import { AdminLayout } from "@/components/admin/AdminLayout";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { DataCard, Table, THead, TBody, Pagination, TableToolbar } from "@/components/admin/DataTable";
import { MoreHorizontal, Plus } from "lucide-react";

const courses = [
  { t: "Advanced Forex Trading", c: "Trading", p: "$249", se: 24, s: "success" },
  { t: "Crypto Fundamentals", c: "Crypto", p: "$129", se: 18, s: "success" },
  { t: "Technical Analysis Mastery", c: "Trading", p: "$199", se: 22, s: "success" },
  { t: "Risk Management 101", c: "Finance", p: "$89", se: 12, s: "warning" },
  { t: "Algorithmic Trading", c: "Trading", p: "$499", se: 36, s: "success" },
  { t: "Options & Derivatives", c: "Finance", p: "$349", se: 28, s: "neutral" },
];

export function CoursesPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="Courses"
        description="Create, edit, and publish courses available on the platform."
        breadcrumbs={[{ label: "Learning" }, { label: "Courses" }]}
        actions={
          <button className="inline-flex h-9 items-center gap-1.5 rounded-md bg-gold px-3 text-xs font-semibold text-gold-foreground hover:bg-gold-deep hover:text-white">
            <Plus className="h-3.5 w-3.5" /> New Course
          </button>
        }
      />

      <DataCard>
        <TableToolbar search="Search courses…" />
        <Table>
          <THead>
            <th>Title</th><th>Category</th><th>Price</th><th>Sessions</th><th>Status</th><th></th>
          </THead>
          <TBody>
            {courses.map((c, i) => (
              <tr key={i}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-12 rounded-md bg-gradient-to-br from-secondary to-accent" />
                    <div>
                      <div className="font-medium leading-tight">{c.t}</div>
                      <div className="text-[11px] text-muted-foreground leading-tight">SKU-{2000 + i}</div>
                    </div>
                  </div>
                </td>
                <td className="text-muted-foreground">{c.c}</td>
                <td className="tabular-nums font-semibold">{c.p}</td>
                <td className="tabular-nums">{c.se}</td>
                <td><StatusBadge tone={c.s as any}>{c.s === "success" ? "Published" : c.s === "warning" ? "Draft" : "Archived"}</StatusBadge></td>
                <td>
                  <button className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </TBody>
        </Table>
        <Pagination total={186} />
      </DataCard>
    </AdminLayout>
  );
}
