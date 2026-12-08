"use client";

import { useCustomerStore } from "@/components/customer/customer-store";
import { Panel } from "@/components/shared/panel";
import { Progress } from "@/components/ui/progress";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

export function LevelCard({ className }: { className?: string }) {
  const { profile, levels, level } = useCustomerStore();
  const sorted = [...levels].sort((a, b) => a.minXp - b.minXp);

  return (
    <Panel className={cn("p-5", className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] text-muted-foreground">LOOP level</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight">{level.current.name}</p>
        </div>
        <p className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-strong tabular">
          {formatNumber(profile.xp)} XP
        </p>
      </div>
      <Progress value={level.progress} className="mt-5 h-2" indicatorClassName="bg-brand" aria-label="Progress to next level" />
      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
        <span>{level.current.name}</span>
        <span>{level.next ? `${formatNumber(level.remaining)} XP to ${level.next.name}` : "Top level reached"}</span>
      </div>
      <ol className="mt-5 grid grid-cols-4 gap-1 border-t pt-4">
        {sorted.map((item) => {
          const reached = profile.xp >= item.minXp;
          return (
            <li key={item.id} className="text-center">
              <span className={cn("mx-auto mb-1.5 block size-1.5 rounded-full", reached ? "bg-brand" : "bg-border")} aria-hidden="true" />
              <span className={cn("block text-xs font-medium", !reached && "text-muted-foreground")}>{item.name}</span>
              <span className="block text-[11px] text-muted-foreground tabular">{formatNumber(item.minXp)}</span>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}
