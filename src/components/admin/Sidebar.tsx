import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, Users, ShieldCheck, BookOpen, PlaySquare, FileQuestion,
  ClipboardList, CreditCard, Gift, Award, Ticket, Target, UserCog,
  Mail, FileText, BarChart3, ScrollText, Settings, ChevronLeft, GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

type Item = { title: string; url: string; icon: React.ComponentType<{ className?: string }> };
type Group = { label: string; items: Item[] };

const groups: Group[] = [
  { label: "Main", items: [{ title: "Dashboard", url: "/", icon: LayoutDashboard }] },
  { label: "User Management", items: [
    { title: "Users", url: "/users", icon: Users },
    { title: "KYC", url: "/kyc", icon: ShieldCheck },
  ]},
  { label: "Learning", items: [
    { title: "Courses", url: "/courses", icon: BookOpen },
    { title: "Sessions", url: "/sessions", icon: PlaySquare },
    { title: "Exams", url: "/exams", icon: ClipboardList },
    { title: "Question Bank", url: "/questions", icon: FileQuestion },
  ]},
  { label: "Finance", items: [
    { title: "Payments", url: "/payments", icon: CreditCard },
    { title: "Reward Claims", url: "/rewards", icon: Gift },
  ]},
  { label: "Certification", items: [
    { title: "Certificates", url: "/certificates", icon: Award },
  ]},
  { label: "Practice", items: [
    { title: "Practice Tokens", url: "/practice-tokens", icon: Ticket },
    { title: "Practice Results", url: "/practice-results", icon: Target },
  ]},
  { label: "System", items: [
    { title: "Sub-Admin", url: "/sub-admin", icon: UserCog },
    { title: "Email Notifications", url: "/emails", icon: Mail },
    { title: "CMS / Pages", url: "/cms", icon: FileText },
    { title: "Reports", url: "/reports", icon: BarChart3 },
    { title: "Audit Logs", url: "/audit", icon: ScrollText },
    { title: "Settings", url: "/settings", icon: Settings },
  ]},
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside
      className={cn(
        "group/sidebar sticky top-0 h-screen shrink-0 border-r border-border bg-sidebar transition-[width] duration-200 ease-out",
        collapsed ? "w-[68px] hover:w-[260px]" : "w-[260px]",
      )}
    >
      <div className="flex h-16 items-center justify-between border-b border-border px-4">
        <Link to="/" className="flex items-center gap-2 overflow-hidden">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-foreground text-background">
            <GraduationCap className="h-4 w-4" />
          </div>
          <span className={cn(
            "text-sm font-semibold tracking-tight whitespace-nowrap transition-opacity",
            collapsed ? "opacity-0 group-hover/sidebar:opacity-100" : "opacity-100",
          )}>
            Amberon <span className="text-muted-foreground font-normal">LMS</span>
          </span>
        </Link>
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="hidden lg:flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>

      <nav className="flex h-[calc(100vh-4rem)] flex-col gap-1 overflow-y-auto px-3 py-4">
        {groups.map((group) => (
          <div key={group.label} className="mb-2">
            <div className={cn(
              "px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground transition-opacity",
              collapsed ? "opacity-0 group-hover/sidebar:opacity-100" : "opacity-100",
            )}>
              {group.label}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.url;
                return (
                  <li key={item.url}>
                    <Link
                      to={item.url}
                      className={cn(
                        "group/item relative flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-accent text-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground",
                      )}
                    >
                      {active && (
                        <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-gold" />
                      )}
                      <item.icon className={cn("h-4 w-4 shrink-0", active && "text-gold-deep")} />
                      <span className={cn(
                        "whitespace-nowrap transition-opacity",
                        collapsed ? "opacity-0 group-hover/sidebar:opacity-100" : "opacity-100",
                      )}>
                        {item.title}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
