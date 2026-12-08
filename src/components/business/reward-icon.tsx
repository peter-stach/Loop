import { Coffee, Croissant, Percent, ShoppingBag, Sparkles, type LucideIcon } from "lucide-react";

import type { RewardCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

const icons: Record<RewardCategory, LucideIcon> = {
  drink: Coffee,
  food: Croissant,
  discount: Percent,
  merch: ShoppingBag,
  experience: Sparkles,
};

export function RewardIcon({ category, className }: { category: RewardCategory; className?: string }) {
  const Icon = icons[category];
  return (
    <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-md border bg-surface text-foreground/70", className)}>
      <Icon className="size-4" aria-hidden="true" />
    </span>
  );
}
