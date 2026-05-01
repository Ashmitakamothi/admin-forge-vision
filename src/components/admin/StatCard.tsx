import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type StatTone = "blue" | "green" | "amber" | "red" | "violet" | "slate";

type ToneStyle = {
  /** Soft tinted card background (5–6% opacity) */
  cardBg: string;
  /** Stronger tinted icon chip (10–12% opacity) */
  iconBg: string;
  /** Icon foreground color */
  iconFg: string;
  /** Wave stroke color (slightly darker tint, ~12% opacity) */
  wave: string;
};

const toneStyles: Record<StatTone, ToneStyle> = {
  blue: {
    cardBg: "rgba(37, 99, 235, 0.05)",
    iconBg: "rgba(37, 99, 235, 0.11)",
    iconFg: "oklch(0.55 0.16 240)",
    wave:   "rgba(37, 99, 235, 0.12)",
  },
  green: {
    cardBg: "rgba(22, 163, 74, 0.05)",
    iconBg: "rgba(22, 163, 74, 0.11)",
    iconFg: "oklch(0.5 0.15 155)",
    wave:   "rgba(22, 163, 74, 0.12)",
  },
  amber: {
    cardBg: "rgba(245, 158, 11, 0.06)",
    iconBg: "rgba(245, 158, 11, 0.13)",
    iconFg: "oklch(0.62 0.16 70)",
    wave:   "rgba(245, 158, 11, 0.14)",
  },
  red: {
    cardBg: "rgba(220, 38, 38, 0.05)",
    iconBg: "rgba(220, 38, 38, 0.11)",
    iconFg: "oklch(0.58 0.2 25)",
    wave:   "rgba(220, 38, 38, 0.12)",
  },
  violet: {
    cardBg: "rgba(139, 92, 246, 0.05)",
    iconBg: "rgba(139, 92, 246, 0.11)",
    iconFg: "oklch(0.55 0.17 290)",
    wave:   "rgba(139, 92, 246, 0.12)",
  },
  slate: {
    cardBg: "rgba(100, 116, 139, 0.04)",
    iconBg: "rgba(100, 116, 139, 0.10)",
    iconFg: "oklch(0.45 0.02 258)",
    wave:   "rgba(100, 116, 139, 0.10)",
  },
};

function WavePattern({ color }: { color: string }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-2 -right-2 h-24 w-40 opacity-90"
      viewBox="0 0 200 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M0 80 Q 50 50, 100 80 T 200 80" stroke={color} strokeWidth="1" fill="none" />
      <path d="M0 95 Q 50 65, 100 95 T 200 95" stroke={color} strokeWidth="1" fill="none" opacity="0.7" />
      <path d="M0 110 Q 50 80, 100 110 T 200 110" stroke={color} strokeWidth="1" fill="none" opacity="0.5" />
    </svg>
  );
}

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
  // Priority cards get a slightly stronger tint (7–8%)
  const cardBg = priority
    ? t.cardBg.replace(/0\.0\d+\)/, "0.08)")
    : t.cardBg;

  return (
    <div
      style={{ backgroundColor: cardBg }}
      className={cn(
        "group relative overflow-hidden rounded-[14px] border p-5",
        "transition-all duration-200 ease-out hover:-translate-y-[3px]",
        priority
          ? "border-[oklch(0.88_0.05_80)] shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_-4px_oklch(0.81_0.14_75/0.22)]"
          : "border-border shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.07)]",
      )}
    >
      <WavePattern color={t.wave} />

      <div className="relative flex items-start justify-between gap-3">
        <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
          {label}
        </div>
        {Icon && (
          <div
            style={{ backgroundColor: t.iconBg }}
            className="flex h-9 w-9 items-center justify-center rounded-[10px]"
          >
            <Icon className="h-[18px] w-[18px]" style={{ color: t.iconFg }} />
          </div>
        )}
      </div>

      <div className="relative mt-3 flex items-end justify-between gap-2">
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
