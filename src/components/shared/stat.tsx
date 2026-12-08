import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { formatCompact, formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import type { Metric } from "@/lib/types";
import { cn } from "@/lib/utils";

export function formatMetric(value: number, format: Metric["format"]) {
  switch (format) {
    case "currency":
      return formatCurrency(value);
    case "percent":
      return formatPercent(value);
    case "compact":
      return formatCompact(value);
    default:
      return formatNumber(value);
  }
}

export function ChangeIndicator({ value, className }: { value: number; className?: string }) {
  const positive = value >= 0;
  const Icon = positive ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-xs font-medium tabular",
        positive ? "text-success" : "text-destructive",
        className,
      )}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {Math.abs(value).toFixed(1)}%
      <span className="sr-only">{positive ? "increase" : "decrease"}</span>
    </span>
  );
}

export function StatGrid({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border xl:grid-cols-4",
        className,
      )}
      {...props}
    />
  );
}

export function Stat({
  label,
  value,
  change,
  hint,
  className,
}: {
  label: string;
  value: React.ReactNode;
  change?: number;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2 bg-card px-4 py-4 sm:px-5", className)}>
      <span className="truncate text-[13px] text-muted-foreground">{label}</span>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="text-xl font-semibold tracking-tight tabular text-foreground sm:text-2xl">{value}</span>
        {typeof change === "number" ? <ChangeIndicator value={change} /> : null}
      </div>
      {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
    </div>
  );
}

export function MetricStat({ metric }: { metric: Metric }) {
  return (
    <Stat
      label={metric.label}
      value={formatMetric(metric.value, metric.format)}
      change={metric.change}
      hint={metric.hint}
    />
  );
}
