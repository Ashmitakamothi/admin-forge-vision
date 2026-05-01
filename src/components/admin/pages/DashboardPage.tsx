import { AdminLayout } from "@/components/admin/AdminLayout";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatCard } from "@/components/admin/StatCard";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { DataCard, Table, THead, TBody } from "@/components/admin/DataTable";
import {
  Users, ShieldAlert, UserCheck, BookOpen, ShoppingBag, TrendingUp,
  GraduationCap, CheckCircle2, ClipboardList, Target, Gift,
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

const revenue = [
  { m: "Jan", v: 18200 }, { m: "Feb", v: 21400 }, { m: "Mar", v: 24800 },
  { m: "Apr", v: 22100 }, { m: "May", v: 28900 }, { m: "Jun", v: 31200 },
  { m: "Jul", v: 29800 }, { m: "Aug", v: 34500 }, { m: "Sep", v: 38900 },
  { m: "Oct", v: 41200 }, { m: "Nov", v: 44800 }, { m: "Dec", v: 47600 },
];
const growth = [
  { m: "Mon", v: 120 }, { m: "Tue", v: 168 }, { m: "Wed", v: 142 },
  { m: "Thu", v: 198 }, { m: "Fri", v: 224 }, { m: "Sat", v: 178 }, { m: "Sun", v: 156 },
];
const exam = [
  { name: "Passed", v: 68, color: "oklch(0.7 0.15 155)" },
  { name: "Failed", v: 22, color: "oklch(0.62 0.22 25)" },
  { name: "In Progress", v: 10, color: "oklch(0.81 0.14 75)" },
];

export function DashboardPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="Dashboard"
        description="Overview of platform performance, learners, and revenue."
        breadcrumbs={[{ label: "Home" }, { label: "Dashboard" }]}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard tone="blue"   label="Total Users"           value="24,892"  delta={{ value: "12.4%", positive: true }}  icon={Users} />
        <StatCard tone="amber"  label="Pending KYC"           value="318"     delta={{ value: "3.2%",  positive: false }} icon={ShieldAlert} />
        <StatCard tone="green"  label="Approved Users"        value="22,104"  delta={{ value: "8.1%",  positive: true }}  icon={UserCheck} />
        <StatCard tone="violet" label="Total Courses"         value="186"                                                  icon={BookOpen} />
        <StatCard tone="green"  label="Total Sales"           value="$1.84M"  delta={{ value: "16.7%", positive: true }}  icon={ShoppingBag} priority />
        <StatCard tone="amber"  label="Monthly Revenue"       value="$47,600" delta={{ value: "6.3%",  positive: true }}  icon={TrendingUp} priority />
        <StatCard tone="blue"   label="Active Learners"       value="9,412"                                                icon={GraduationCap} />
        <StatCard tone="green"  label="Course Completion"     value="74.2%"   delta={{ value: "1.8%",  positive: true }}  icon={CheckCircle2} />
        <StatCard tone="slate"  label="Exam Pass Ratio"       value="68 / 32"                                              icon={ClipboardList} />
        <StatCard tone="green"  label="Practice Passed"       value="3,184"                                                icon={Target} />
        <StatCard tone="red"    label="Reward Claims Pending" value="42"                                                   icon={Gift} />
        <StatCard tone="blue"   label="Avg. Session Time"     value="34m 12s" delta={{ value: "4.2%",  positive: true }}  icon={TrendingUp} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <DataCard className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold">Revenue Trend</h3>
              <p className="text-xs text-muted-foreground">Last 12 months</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-gold" /> Revenue</span>
            </div>
          </div>
          <div className="h-72 px-3 py-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.81 0.14 75)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="oklch(0.81 0.14 75)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.922 0.005 256)" vertical={false} />
                <XAxis dataKey="m" tick={{ fontSize: 11, fill: "oklch(0.55 0.02 258)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "oklch(0.55 0.02 258)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ background: "white", border: "1px solid oklch(0.922 0.005 256)", borderRadius: 8, fontSize: 12 }}
                  formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]}
                />
                <Area type="monotone" dataKey="v" stroke="oklch(0.72 0.15 70)" strokeWidth={2} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </DataCard>

        <DataCard>
          <div className="border-b border-border px-5 py-4">
            <h3 className="text-sm font-semibold">Exam Performance</h3>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </div>
          <div className="h-72 px-3 py-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={exam} dataKey="v" innerRadius={55} outerRadius={85} paddingAngle={2}>
                  {exam.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "white", border: "1px solid oklch(0.922 0.005 256)", borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="-mt-4 flex justify-center gap-4 text-xs">
              {exam.map((e) => (
                <div key={e.name} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: e.color }} />
                  <span className="text-muted-foreground">{e.name}</span>
                  <span className="font-semibold tabular-nums">{e.v}%</span>
                </div>
              ))}
            </div>
          </div>
        </DataCard>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <DataCard>
          <div className="border-b border-border px-5 py-4">
            <h3 className="text-sm font-semibold">User Growth</h3>
            <p className="text-xs text-muted-foreground">New signups this week</p>
          </div>
          <div className="h-56 px-3 py-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growth} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.922 0.005 256)" vertical={false} />
                <XAxis dataKey="m" tick={{ fontSize: 11, fill: "oklch(0.55 0.02 258)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "oklch(0.55 0.02 258)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "white", border: "1px solid oklch(0.922 0.005 256)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="v" fill="oklch(0.21 0.03 264)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DataCard>

        <DataCard className="lg:col-span-2">
          <div className="border-b border-border px-5 py-4">
            <h3 className="text-sm font-semibold">Course Completion Rate</h3>
            <p className="text-xs text-muted-foreground">Top performing courses</p>
          </div>
          <div className="space-y-4 px-5 py-5">
            {[
              { name: "Advanced Forex Trading", pct: 86 },
              { name: "Crypto Fundamentals", pct: 74 },
              { name: "Technical Analysis Mastery", pct: 68 },
              { name: "Risk Management 101", pct: 59 },
              { name: "Algorithmic Trading", pct: 42 },
            ].map((c) => (
              <div key={c.name}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground">{c.name}</span>
                  <span className="tabular-nums text-muted-foreground">{c.pct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-gold"
                    style={{ width: `${c.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </DataCard>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <DataCard>
          <div className="border-b border-border px-5 py-4">
            <h3 className="text-sm font-semibold">Recent Registrations</h3>
          </div>
          <Table>
            <THead>
              <th>User</th><th>Country</th><th>Status</th>
            </THead>
            <TBody>
              {[
                ["Priya Mehta", "IN", "success"],
                ["John Carter", "US", "warning"],
                ["Aiko Tanaka", "JP", "success"],
                ["Luca Rossi", "IT", "neutral"],
                ["Sara Khan", "AE", "warning"],
              ].map(([n, c, t], i) => (
                <tr key={i}>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-[10px] font-semibold">{(n as string).split(" ").map(s => s[0]).join("")}</div>
                      <span className="font-medium">{n}</span>
                    </div>
                  </td>
                  <td className="text-muted-foreground">{c}</td>
                  <td><StatusBadge tone={t as any}>{t === "success" ? "Verified" : t === "warning" ? "KYC Pending" : "New"}</StatusBadge></td>
                </tr>
              ))}
            </TBody>
          </Table>
        </DataCard>

        <DataCard>
          <div className="border-b border-border px-5 py-4">
            <h3 className="text-sm font-semibold">Recent Payments</h3>
          </div>
          <Table>
            <THead>
              <th>User</th><th>Amount</th><th>Status</th>
            </THead>
            <TBody>
              {[
                ["Rahul Singh", "$249.00", "success"],
                ["Emma Wilson", "$129.00", "success"],
                ["Carlos Diaz", "$499.00", "warning"],
                ["Mia Chen", "$89.00", "success"],
                ["Yusuf Ali", "$199.00", "danger"],
              ].map(([n, a, t], i) => (
                <tr key={i}>
                  <td className="font-medium">{n}</td>
                  <td className="tabular-nums font-semibold">{a}</td>
                  <td><StatusBadge tone={t as any}>{t === "success" ? "Paid" : t === "warning" ? "Pending" : "Refunded"}</StatusBadge></td>
                </tr>
              ))}
            </TBody>
          </Table>
        </DataCard>

        <DataCard>
          <div className="border-b border-border px-5 py-4">
            <h3 className="text-sm font-semibold">Recent Practice Results</h3>
          </div>
          <Table>
            <THead>
              <th>User</th><th>Score</th><th>Result</th>
            </THead>
            <TBody>
              {[
                ["Anika Roy", "92%", "success"],
                ["Marco Bellini", "67%", "warning"],
                ["Lina Park", "88%", "success"],
                ["David Brown", "54%", "danger"],
                ["Hana Sato", "78%", "success"],
              ].map(([n, s, t], i) => (
                <tr key={i}>
                  <td className="font-medium">{n}</td>
                  <td className="tabular-nums font-semibold">{s}</td>
                  <td><StatusBadge tone={t as any}>{t === "success" ? "Passed" : t === "warning" ? "Retry" : "Failed"}</StatusBadge></td>
                </tr>
              ))}
            </TBody>
          </Table>
        </DataCard>
      </div>
    </AdminLayout>
  );
}
