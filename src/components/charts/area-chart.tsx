"use client";

import { useId, useState } from "react";

import { formatCompact } from "@/lib/format";
import type { TimePoint } from "@/lib/types";
import { cn } from "@/lib/utils";
import { niceMax, ticks } from "./scale";

export function AreaChart({
  data,
  height = 220,
  formatValue = (value) => value.toLocaleString("en-GB"),
  valueLabel = "Value",
  className,
}: {
  data: TimePoint[];
  height?: number;
  formatValue?: (value: number) => string;
  valueLabel?: string;
  className?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const gradientId = useId();
  const max = niceMax(Math.max(...data.map((point) => point.value)));
  const gridTicks = ticks(max);
  const points = data.map((point, index) => ({
    x: data.length === 1 ? 50 : (index / (data.length - 1)) * 100,
    y: 100 - (point.value / max) * 100,
  }));
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = `${line} L100,100 L0,100 Z`;
  const activePoint = active !== null ? points[active] : null;

  return (
    <div
      className={cn("relative select-none", className)}
      role="img"
      aria-label={`${valueLabel} trend from ${formatValue(data[0]?.value ?? 0)} to ${formatValue(data.at(-1)?.value ?? 0)}`}
    >
      <div className="relative flex" style={{ height }}>
        <div className="relative w-12 shrink-0 text-[11px] text-muted-foreground tabular">
          {gridTicks.map((tick) => (
            <span key={tick} className="absolute right-3 -translate-y-1/2" style={{ top: `${100 - (tick / max) * 100}%` }}>
              {formatCompact(tick)}
            </span>
          ))}
        </div>
        <div className="relative flex-1">
          {gridTicks.map((tick) => (
            <div
              key={tick}
              className={cn("absolute inset-x-0 border-t", tick === 0 ? "border-border" : "border-dashed border-border/70")}
              style={{ top: `${100 - (tick / max) * 100}%` }}
            />
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            <defs>
              <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-1)" stopOpacity="0.14" />
                <stop offset="100%" stopColor="var(--chart-1)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={area} fill={`url(#${gradientId})`} />
            <path d={line} fill="none" stroke="var(--chart-1)" strokeWidth="1.75" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          </svg>
          {activePoint ? (
            <>
              <div className="pointer-events-none absolute inset-y-0 border-l border-foreground/15" style={{ left: `${activePoint.x}%` }} />
              <div
                className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-chart-1 shadow-sm"
                style={{ left: `${activePoint.x}%`, top: `${activePoint.y}%` }}
              />
              <div
                className={cn(
                  "pointer-events-none absolute z-10 -translate-y-full rounded-md border bg-popover px-2.5 py-1.5 text-xs whitespace-nowrap shadow-sm",
                  activePoint.x > 70 ? "-translate-x-full -ml-3" : "ml-3",
                )}
                style={{ left: `${activePoint.x}%`, top: `${activePoint.y}%` }}
              >
                <div className="text-muted-foreground">{data[active!].label}</div>
                <div className="font-medium tabular">{formatValue(data[active!].value)}</div>
              </div>
            </>
          ) : null}
          <div className="absolute inset-0 flex" onMouseLeave={() => setActive(null)}>
            {data.map((point, index) => (
              <div key={`${point.label}-${index}`} className="h-full flex-1" onMouseEnter={() => setActive(index)} />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 ml-12 flex justify-between text-[11px] text-muted-foreground">
        {data.map((point, index) => (
          <span key={`${point.label}-x-${index}`} className={cn(index % 2 === 1 && "hidden sm:inline")}>
            {point.label}
          </span>
        ))}
      </div>
    </div>
  );
}
