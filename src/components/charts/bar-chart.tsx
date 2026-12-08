"use client";

import { useState } from "react";

import { formatCompact } from "@/lib/format";
import type { TimePoint } from "@/lib/types";
import { cn } from "@/lib/utils";
import { niceMax, ticks } from "./scale";

export function BarChart({
  data,
  height = 220,
  formatValue = (value) => value.toLocaleString("en-GB"),
  valueLabel = "Value",
  labelEvery = 1,
  className,
}: {
  data: TimePoint[];
  height?: number;
  formatValue?: (value: number) => string;
  valueLabel?: string;
  labelEvery?: number;
  className?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const max = niceMax(Math.max(...data.map((point) => point.value)));
  const gridTicks = ticks(max);
  const total = data.reduce((sum, point) => sum + point.value, 0);

  return (
    <div
      className={cn("relative select-none", className)}
      role="img"
      aria-label={`${valueLabel} bar chart, ${data.length} periods, total ${formatValue(total)}`}
    >
      <div className="relative flex" style={{ height }}>
        <div className="relative w-10 shrink-0 text-[11px] text-muted-foreground tabular">
          {gridTicks.map((tick) => (
            <span
              key={tick}
              className="absolute right-2 -translate-y-1/2"
              style={{ top: `${100 - (tick / max) * 100}%` }}
            >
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
          <div className="absolute inset-0 flex items-end gap-[3px] sm:gap-1" onMouseLeave={() => setActive(null)}>
            {data.map((point, index) => (
              <div
                key={`${point.label}-${index}`}
                className="group relative flex h-full flex-1 items-end"
                onMouseEnter={() => setActive(index)}
              >
                <div
                  className={cn(
                    "w-full rounded-t-[2px] transition-[background-color,opacity] duration-150",
                    active === index ? "bg-chart-1" : "bg-chart-1/55",
                    active !== null && active !== index && "opacity-50",
                  )}
                  style={{ height: `${(point.value / max) * 100}%` }}
                />
                {active === index ? (
                  <div
                    className={cn(
                      "pointer-events-none absolute z-10 mb-2 -translate-x-1/2 rounded-md border bg-popover px-2.5 py-1.5 text-xs whitespace-nowrap shadow-sm animate-fade-in",
                      index < 2 ? "left-0 translate-x-0" : index > data.length - 3 ? "right-0 left-auto translate-x-0" : "left-1/2",
                    )}
                    style={{ bottom: `${(point.value / max) * 100}%` }}
                  >
                    <div className="text-muted-foreground">{point.label}</div>
                    <div className="font-medium tabular text-foreground">
                      {formatValue(point.value)} <span className="font-normal text-muted-foreground">{valueLabel.toLowerCase()}</span>
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 ml-10 flex gap-[3px] text-[11px] text-muted-foreground sm:gap-1">
        {data.map((point, index) => (
          <span key={`${point.label}-x-${index}`} className="relative h-4 flex-1">
            {index % labelEvery === 0 ? (
              <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">{point.label}</span>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}
