import { cn } from "@/lib/utils";

type Tone = "success" | "warning" | "danger" | "info" | "neutral" | "gold";

const styles: Record<Tone, string> = {
  success: "bg-success-soft text-[oklch(0.45_0.15_155)] ring-1 ring-inset ring-[oklch(0.7_0.15_155/0.2)]",
  warning: "bg-warning-soft text-gold-deep ring-1 ring-inset ring-[oklch(0.81_0.14_75/0.25)]",
  danger:  "bg-danger-soft text-[oklch(0.5_0.2_25)] ring-1 ring-inset ring-[oklch(0.62_0.22_25/0.2)]",
  info:    "bg-info-soft text-[oklch(0.45_0.13_240)] ring-1 ring-inset ring-[oklch(0.65_0.13_240/0.2)]",
  neutral: "bg-secondary text-muted-foreground ring-1 ring-inset ring-border",
  gold:    "bg-gold-soft text-gold-deep ring-1 ring-inset ring-[oklch(0.81_0.14_75/0.3)]",
};

export function StatusBadge({ tone = "neutral", children, className }: {
  tone?: Tone; children: React.ReactNode; className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit min-w-fit max-w-max shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 align-middle text-[12px] font-medium leading-none",
        styles[tone],
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 shrink-0 rounded-full",
          tone === "success" && "bg-[oklch(0.55_0.18_155)]",
          tone === "warning" && "bg-gold",
          tone === "danger" && "bg-[oklch(0.6_0.22_25)]",
          tone === "info" && "bg-[oklch(0.6_0.13_240)]",
          tone === "neutral" && "bg-muted-foreground",
          tone === "gold" && "bg-gold",
        )}
      />
      {children}
    </span>
  );
}

