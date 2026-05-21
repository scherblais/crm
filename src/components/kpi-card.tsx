import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string;
  delta?: number;
  hint?: string;
  trend?: number[];
  className?: string;
}

export function KpiCard({
  label,
  value,
  delta,
  hint,
  trend,
  className,
}: KpiCardProps) {
  const deltaPositive = (delta ?? 0) >= 0;
  return (
    <Card className={cn("p-5 gap-3", className)}>
      <div className="flex items-start justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        {delta !== undefined && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium",
              deltaPositive
                ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "bg-rose-100 text-rose-900 dark:bg-rose-500/15 dark:text-rose-300",
            )}
          >
            {deltaPositive ? (
              <ArrowUpIcon className="size-3" />
            ) : (
              <ArrowDownIcon className="size-3" />
            )}
            {Math.abs(delta)}%
          </span>
        )}
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold tracking-tight">{value}</p>
        {trend && trend.length > 1 && <Sparkline values={trend} />}
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </Card>
  );
}

function Sparkline({ values }: { values: number[] }) {
  const w = 80;
  const h = 32;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const step = w / (values.length - 1);
  const points = values
    .map((v, i) => `${(i * step).toFixed(1)},${(h - ((v - min) / range) * h).toFixed(1)}`)
    .join(" ");
  const last = values[values.length - 1];
  const up = last >= values[0];
  return (
    <svg width={w} height={h} aria-hidden className="overflow-visible">
      <polyline
        fill="none"
        stroke={up ? "var(--color-emerald-500, #10b981)" : "var(--color-rose-500, #f43f5e)"}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}
