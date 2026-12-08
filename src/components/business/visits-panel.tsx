"use client";

import { useState } from "react";

import { BarChart } from "@/components/charts/bar-chart";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatNumber } from "@/lib/format";
import type { TimePoint } from "@/lib/types";

type Series = "visits" | "redemptions";

export function VisitsPanel({ data, className }: { data: TimePoint[]; className?: string }) {
  const [series, setSeries] = useState<Series>("visits");
  const points = data.map((point) => ({
    label: point.label,
    value: series === "visits" ? point.value : point.secondary ?? 0,
  }));
  const total = points.reduce((sum, point) => sum + point.value, 0);
  const average = Math.round(total / Math.max(points.length, 1));

  return (
    <Panel className={className}>
      <PanelHeader
        title={series === "visits" ? "Member visits" : "Reward redemptions"}
        description={`${formatNumber(total)} in the last 30 days · ${formatNumber(average)} per day on average`}
        action={
          <Tabs value={series} onValueChange={(value) => setSeries(value as Series)}>
            <TabsList aria-label="Chart series">
              <TabsTrigger value="visits">Visits</TabsTrigger>
              <TabsTrigger value="redemptions">Redemptions</TabsTrigger>
            </TabsList>
          </Tabs>
        }
      />
      <PanelBody>
        <BarChart data={points} valueLabel={series === "visits" ? "Visits" : "Redemptions"} labelEvery={5} height={220} />
      </PanelBody>
    </Panel>
  );
}
