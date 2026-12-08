import type { Tier } from "@/lib/types";
import { cn } from "@/lib/utils";

const tierDots = ["bg-muted-foreground/40", "bg-[oklch(0.7_0.02_250)]", "bg-[oklch(0.75_0.13_80)]", "bg-brand", "bg-foreground"];

export function tierDotClass(tiers: Tier[], tierId: string) {
  const index = [...tiers].sort((a, b) => a.minXp - b.minXp).findIndex((tier) => tier.id === tierId);
  return tierDots[Math.max(0, index) % tierDots.length];
}

export function TierBadge({ tiers, tierId, className }: { tiers: Tier[]; tierId: string; className?: string }) {
  const tier = tiers.find((item) => item.id === tierId);
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[13px] whitespace-nowrap", className)}>
      <span className={cn("size-2 rounded-full", tierDotClass(tiers, tierId))} aria-hidden="true" />
      {tier?.name ?? "—"}
    </span>
  );
}
