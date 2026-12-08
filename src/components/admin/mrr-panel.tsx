"use client";

import { AreaChart } from "@/components/charts/area-chart";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { ChangeIndicator } from "@/components/shared/stat";
import { formatCurrency } from "@/lib/format";
import type { TimePoint } from "@/lib/types";

export function MrrPanel({ data, className }: { data: TimePoint[]; className?: string }) {
  const latest = data.at(-1)?.value ?? 0;
  const first = data[0]?.value ?? 0;
  const growth = first ? ((latest - first) / first) * 100 : 0;
  return (
    <Panel className={className}>
      <PanelHeader
        title="Monthly recurring revenue"
        description="Last 12 months, all plans, excluding VAT"
        action={
          <div className="text-right">
            <p className="text-lg font-semibold tracking-tight tabular">{formatCurrency(latest)}</p>
            <ChangeIndicator value={growth} />
          </div>
        }
      />
      <PanelBody>
        <AreaChart data={data} valueLabel="MRR" formatValue={(value) => formatCurrency(value)} height={290} />
      </PanelBody>
    </Panel>
  );
}
