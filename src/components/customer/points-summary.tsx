"use client";

import { useCustomerStore } from "@/components/customer/customer-store";
import { Panel } from "@/components/shared/panel";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

export function PointsSummary({ className }: { className?: string }) {
  const { memberships, totalPoints } = useCustomerStore();
  return (
    <Panel className={cn("p-5", className)}>
      <p className="text-[13px] text-muted-foreground">Total points</p>
      <p className="mt-1 text-4xl font-semibold tracking-tight tabular">{formatNumber(totalPoints)}</p>
      <p className="text-[13px] text-muted-foreground">across {memberships.length} businesses</p>
      <div className="mt-5 flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
        {memberships.map((membership) => (
          <div
            key={membership.id}
            className="h-full transition-all duration-500 first:rounded-l-full last:rounded-r-full"
            style={{ width: `${(membership.points / Math.max(totalPoints, 1)) * 100}%`, backgroundColor: membership.cardColor }}
          />
        ))}
      </div>
      <ul className="mt-4 space-y-2">
        {memberships.map((membership) => (
          <li key={membership.id} className="flex items-center gap-2.5 text-[13px]">
            <span className="size-2 rounded-full" style={{ backgroundColor: membership.cardColor }} aria-hidden="true" />
            <span className="truncate">{membership.businessName}</span>
            <span className="ml-auto font-medium tabular">{formatNumber(membership.points)}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
