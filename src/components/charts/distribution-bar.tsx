import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface DistributionSegment {
  label: string;
  value: number;
  colorClassName: string;
}

export function DistributionBar({ segments, className }: { segments: DistributionSegment[]; className?: string }) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0) || 1;
  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
        {segments.map((segment) => (
          <div
            key={segment.label}
            className={cn("h-full first:rounded-l-full last:rounded-r-full", segment.colorClassName)}
            style={{ width: `${(segment.value / total) * 100}%` }}
          />
        ))}
      </div>
      <ul className="space-y-2.5">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-2.5 text-[13px]">
            <span className={cn("size-2 rounded-full", segment.colorClassName)} aria-hidden="true" />
            <span className="text-foreground">{segment.label}</span>
            <span className="ml-auto tabular text-foreground">{formatNumber(segment.value)}</span>
            <span className="w-12 text-right tabular text-muted-foreground">
              {((segment.value / total) * 100).toFixed(1)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
