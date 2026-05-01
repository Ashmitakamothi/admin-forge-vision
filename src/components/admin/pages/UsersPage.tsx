import { AdminLayout } from "@/components/admin/AdminLayout";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { DataCard, Table, THead, TBody, Pagination, TableToolbar } from "@/components/admin/DataTable";
import { MoreHorizontal } from "lucide-react";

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

const Select = ({ label }: { label: string }) => (
  <select className="h-9 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-gold/30">
    <option>{label}</option>
  </select>
);

export function UsersPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="Users"
        description="Manage learners, KYC status, and account access."
        breadcrumbs={[{ label: "User Management" }, { label: "Users" }]}
        actions={
          <button className="inline-flex h-9 items-center gap-1.5 rounded-md bg-gold px-3 text-xs font-semibold text-gold-foreground hover:bg-gold-deep hover:text-white">
            + Invite User
          </button>
        }
      />

      <DataCard>
        <TableToolbar
          search="Search users by name or email…"
          filters={
            <div className="hidden gap-2 md:flex">
              <Select label="KYC Status" />
              <Select label="Country" />
              <Select label="Course" />
              <Select label="Status" />
            </div>
          }
        />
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
