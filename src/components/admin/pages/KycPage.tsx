import { AdminLayout } from "@/components/admin/AdminLayout";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { DataCard, Table, THead, TBody, Pagination, TableToolbar } from "@/components/admin/DataTable";
import { AlertTriangle, Check, X, RefreshCw } from "lucide-react";

const rows = [
  { u: "Priya Mehta", d: "Passport", s: "warning", date: "May 1, 2026" },
  { u: "Rahul Singh", d: "Driver License", s: "warning", date: "Apr 30, 2026" },
  { u: "Emma Wilson", d: "National ID", s: "success", date: "Apr 30, 2026" },
  { u: "Carlos Diaz", d: "Passport", s: "danger", date: "Apr 29, 2026" },
  { u: "Mia Chen", d: "National ID", s: "warning", date: "Apr 29, 2026" },
  { u: "Yusuf Ali", d: "Passport", s: "warning", date: "Apr 28, 2026" },
];

export function KycPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="KYC Verification"
        description="Review and approve identity documents submitted by learners."
        breadcrumbs={[{ label: "User Management" }, { label: "KYC" }]}
      />

      <div className="mb-4 flex items-start gap-3 rounded-lg border border-[oklch(0.81_0.14_75/0.3)] bg-gold-soft p-3.5">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
        <div className="text-sm">
          <span className="font-semibold text-gold-deep">KYC approval required</span>
          <span className="text-foreground"> before learners can purchase or enroll in any course.</span>
        </div>
      </div>

      <DataCard>
        <TableToolbar search="Search by user or document ID…" />
        <Table>
          <THead>
            <th>User</th><th>Document Type</th><th>Status</th><th>Submitted</th><th>Actions</th>
          </THead>
          <TBody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-[11px] font-semibold">{r.u.split(" ").map(s => s[0]).join("")}</div>
                    <span className="font-medium">{r.u}</span>
                  </div>
                </td>
                <td className="text-muted-foreground">{r.d}</td>
                <td><StatusBadge tone={r.s as any}>{r.s === "success" ? "Approved" : r.s === "warning" ? "Pending" : "Rejected"}</StatusBadge></td>
                <td className="text-muted-foreground">{r.date}</td>
                <td>
                  <div className="flex items-center gap-1.5">
                    <button className="inline-flex h-7 items-center gap-1 rounded-md bg-success-soft px-2 text-[11px] font-semibold text-[oklch(0.45_0.15_155)] hover:bg-[oklch(0.94_0.07_155)]">
                      <Check className="h-3 w-3" /> Approve
                    </button>
                    <button className="inline-flex h-7 items-center gap-1 rounded-md bg-danger-soft px-2 text-[11px] font-semibold text-[oklch(0.5_0.2_25)] hover:bg-[oklch(0.95_0.06_25)]">
                      <X className="h-3 w-3" /> Reject
                    </button>
                    <button className="inline-flex h-7 items-center gap-1 rounded-md border border-border px-2 text-[11px] font-medium text-foreground hover:bg-accent">
                      <RefreshCw className="h-3 w-3" /> Resubmit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </TBody>
        </Table>
        <Pagination total={318} />
      </DataCard>
    </AdminLayout>
  );
}
