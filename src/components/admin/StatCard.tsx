import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type StatTone = "blue" | "green" | "amber" | "red" | "violet" | "slate";

const toneStyles: Record<StatTone, { bg: string; fg: string }> = {
  blue:   { bg: "bg-[oklch(0.95_0.04_240)]",  fg: "text-[oklch(0.55_0.16_240)]" },
  green:  { bg: "bg-[oklch(0.95_0.05_155)]",  fg: "text-[oklch(0.5_0.15_155)]"  },
  amber:  { bg: "bg-[oklch(0.96_0.07_80)]",   fg: "text-[oklch(0.62_0.16_70)]"  },
  red:    { bg: "bg-[oklch(0.95_0.04_25)]",   fg: "text-[oklch(0.58_0.2_25)]"   },
  violet: { bg: "bg-[oklch(0.95_0.04_290)]",  fg: "text-[oklch(0.55_0.17_290)]" },
  slate:  { bg: "bg-secondary",                fg: "text-muted-foreground"       },
};

export function StatCard({
  label, value, delta, icon: Icon, tone = "slate", priority = false,
}: {
  label: string;
  value: string;
  delta?: { value: string; positive?: boolean };
  icon?: React.ComponentType<{ className?: string }>;
  tone?: StatTone;
  /** Highlight key cards (e.g. Total Sales, Monthly Revenue) */
  priority?: boolean;
  /** @deprecated use tone="amber" */
  accent?: boolean;
}) {
  const t = toneStyles[tone];

  return (
    <div
      className={cn(
        "group relative rounded-[14px] border bg-card p-5",
        "transition-all duration-200 ease-out hover:-translate-y-0.5",
        priority
          ? "border-[oklch(0.88_0.05_80)] shadow-[0_4px_14px_-2px_oklch(0.81_0.14_75/0.18)] hover:shadow-[0_8px_20px_-4px_oklch(0.81_0.14_75/0.25)]"
          : "border-border shadow-[0_2px_8px_oklch(0.21_0.03_264/0.04)] hover:shadow-[0_4px_14px_oklch(0.21_0.03_264/0.07)]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
          {label}
        </div>
        {Icon && (
          <div className={cn("flex h-9 w-9 items-center justify-center rounded-[10px]", t.bg)}>
            <Icon className={cn("h-[18px] w-[18px]", t.fg)} />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <div className="text-[26px] font-semibold leading-none tracking-tight text-foreground tabular-nums">
          {value}
        </div>
        {delta && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums",
              delta.positive
                ? "text-[oklch(0.55_0.17_150)]"
                : "text-[oklch(0.58_0.22_25)]",
            )}
          >
            {delta.positive ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {delta.value}
          </span>
        )}
      </div>
    </div>
  );
}
