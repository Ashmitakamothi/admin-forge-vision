import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label, value, delta, icon: Icon, accent,
}: {
  label: string;
  value: string;
  delta?: { value: string; positive?: boolean };
  icon?: React.ComponentType<{ className?: string }>;
  accent?: boolean;
}) {
  return (
    <div className="group relative rounded-xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
        {Icon && (
          <div className={cn(
            "flex h-8 w-8 items-center justify-center rounded-md",
            accent ? "bg-gold-soft text-gold-deep" : "bg-secondary text-muted-foreground",
          )}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <div className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">{value}</div>
        {delta && (
          <span className={cn(
            "inline-flex items-center text-xs font-medium",
            delta.positive ? "text-[oklch(0.55_0.18_155)]" : "text-[oklch(0.6_0.22_25)]",
          )}>
            {delta.positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {delta.value}
          </span>
        )}
      </div>
    </div>
  );
}
