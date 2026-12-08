"use client";

import { useState } from "react";

import { BarChart } from "@/components/charts/bar-chart";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatNumber } from "@/lib/format";
import type { TimePoint } from "@/lib/types";

type Range = "7d" | "30d" | "90d";
type Series = "businesses" | "customers";

export function SignupsPanel({ data, className }: { data: Record<Range, TimePoint[]>; className?: string }) {
  const [range, setRange] = useState<Range>("30d");
  const [series, setSeries] = useState<Series>("businesses");
  const points = data[range].map((point) => ({
    label: point.label,
    value: series === "businesses" ? point.value : point.secondary ?? 0,
  }));
  const total = points.reduce((sum, point) => sum + point.value, 0);

  return (
    <Panel className={className}>
      <PanelHeader
        title="Sign-ups"
        description={`${formatNumber(total)} new ${series} in the selected period`}
        action={
          <Tabs value={range} onValueChange={(value) => setRange(value as Range)}>
            <TabsList aria-label="Time range">
              <TabsTrigger value="7d">7D</TabsTrigger>
              <TabsTrigger value="30d">30D</TabsTrigger>
              <TabsTrigger value="90d">90D</TabsTrigger>
            </TabsList>
          </Tabs>
        }
      />
      <PanelBody>
        <div className="mb-4 flex gap-4 text-[13px]" role="radiogroup" aria-label="Series">
          {(["businesses", "customers"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={series === option}
              onClick={() => setSeries(option)}
              className="flex items-center gap-2 rounded-sm text-muted-foreground transition-colors hover:text-foreground aria-checked:text-foreground"
            >
              <span className={series === option ? "size-2 rounded-full bg-brand" : "size-2 rounded-full border border-muted-foreground/50"} />
              {option === "businesses" ? "Businesses" : "Customers"}
            </button>
          ))}
        </div>
        <BarChart data={points} valueLabel={series === "businesses" ? "Businesses" : "Customers"} labelEvery={range === "30d" ? 5 : 1} height={200} />
      </PanelBody>
    </Panel>
  );
}
