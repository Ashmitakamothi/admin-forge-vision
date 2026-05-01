import { cn } from "@/lib/utils";

export type CertData = {
  id: string;
  user: string;
  course: string;
  issueDate: string;
  signatory?: string;
  signatoryTitle?: string;
};

/** Inline SVG QR-like grid for preview (deterministic from id). */
function FauxQR({ value, size = 88 }: { value: string; size?: number }) {
  // 16x16 deterministic pseudo-random grid
  const N = 16;
  let h = 0;
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  const cells: boolean[] = [];
  for (let i = 0; i < N * N; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    cells.push((h & 1) === 1);
  }
  // Force three corner finder squares
  const setCorner = (cx: number, cy: number) => {
    for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
      const i = (cy + y) * N + (cx + x);
      const onBorder = x === 0 || y === 0 || x === 6 || y === 6;
      const inner = x >= 2 && x <= 4 && y >= 2 && y <= 4;
      cells[i] = onBorder || inner;
    }
    // separator
    for (let y = -1; y <= 7; y++) for (let x = -1; x <= 7; x++) {
      if ((x === -1 || x === 7 || y === -1 || y === 7) &&
          cx + x >= 0 && cx + x < N && cy + y >= 0 && cy + y < N) {
        cells[(cy + y) * N + (cx + x)] = false;
      }
    }
  };
  setCorner(0, 0); setCorner(N - 7, 0); setCorner(0, N - 7);
  const cell = size / N;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rounded-md bg-white p-1">
      <rect width={size} height={size} fill="white" />
      {cells.map((on, i) => on && (
        <rect key={i}
          x={(i % N) * cell} y={Math.floor(i / N) * cell}
          width={cell} height={cell} fill="#111827" />
      ))}
    </svg>
  );
}

export function CertificatePreview({
  data, className, accent = "gold",
}: {
  data: CertData;
  className?: string;
  accent?: "gold" | "blue" | "green";
}) {
  const accentBar =
    accent === "blue" ? "from-[oklch(0.65_0.13_240)] to-[oklch(0.55_0.13_240)]" :
    accent === "green" ? "from-[oklch(0.7_0.15_155)] to-[oklch(0.55_0.18_155)]" :
    "from-gold to-gold-deep";

  return (
    <div className={cn(
      "relative aspect-[1.414/1] w-full overflow-hidden rounded-xl border-[6px] border-double border-gold-deep/40 bg-white shadow-card",
      className,
    )}>
      {/* corner ornaments */}
      <div className="pointer-events-none absolute inset-0">
        <div className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", accentBar)} />
        <div className={cn("absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r", accentBar)} />
        <svg className="absolute left-3 top-3 h-10 w-10 text-gold-deep/60" viewBox="0 0 40 40" fill="none">
          <path d="M2 14V2h12" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 18V6h12" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="absolute right-3 top-3 h-10 w-10 rotate-90 text-gold-deep/60" viewBox="0 0 40 40" fill="none">
          <path d="M2 14V2h12" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 18V6h12" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative flex h-full flex-col items-center px-[6%] py-[5%] text-center">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-deep">
          <span className="h-px w-8 bg-gold-deep/60" />
          Amberon Academy
          <span className="h-px w-8 bg-gold-deep/60" />
        </div>

        <h2 className="mt-3 font-serif text-[clamp(20px,3.2vw,34px)] font-semibold leading-tight text-foreground">
          Certificate of Completion
        </h2>
        <p className="mt-1 text-[11px] text-muted-foreground">This certificate is proudly presented to</p>

        <p className="mt-3 font-serif text-[clamp(22px,4vw,40px)] font-bold leading-tight text-foreground">
          {data.user}
        </p>
        <div className={cn("mx-auto mt-1 h-0.5 w-2/3 bg-gradient-to-r", accentBar, "opacity-70")} />

        <p className="mt-3 max-w-[80%] text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
          For successfully completing the course
        </p>
        <p className="mt-1 font-serif text-[clamp(14px,2vw,20px)] font-semibold text-foreground">
          “{data.course}”
        </p>

        <div className="mt-auto grid w-full grid-cols-3 items-end gap-3 pt-4 text-[10px]">
          <div className="text-left">
            <div className="border-b border-foreground/40 pb-1 font-serif text-sm">{data.issueDate}</div>
            <div className="mt-1 uppercase tracking-wider text-muted-foreground">Issue Date</div>
          </div>
          <div className="text-center">
            <div className="border-b border-foreground/40 pb-1 font-serif text-sm italic">
              {data.signatory ?? "A. Mansouri"}
            </div>
            <div className="mt-1 uppercase tracking-wider text-muted-foreground">
              {data.signatoryTitle ?? "Director, Academy"}
            </div>
          </div>
          <div className="flex flex-col items-end">
            <FauxQR value={data.id} size={64} />
            <div className="mt-1 text-[9px] uppercase tracking-wider text-muted-foreground">
              {data.id}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
