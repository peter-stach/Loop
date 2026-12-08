"use client";

import { BarChart } from "@/components/charts/bar-chart";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { formatNumber } from "@/lib/format";
import type { TimePoint } from "@/lib/types";

export function TransactionsPanel({ data, className }: { data: TimePoint[]; className?: string }) {
  const total = data.reduce((sum, point) => sum + point.value, 0);
  return (
    <Panel className={className}>
      <PanelHeader title="Loyalty transactions" description={`${formatNumber(total)} in the last 14 days · all programs`} />
      <PanelBody>
        <BarChart data={data} valueLabel="Transactions" labelEvery={2} height={200} />
      </PanelBody>
    </Panel>
  );
}
