import { Building2, CreditCard, Gift, ServerCog, ShieldCheck, type LucideIcon } from "lucide-react";

import { formatRelative } from "@/lib/format";
import type { ActivityType, PlatformEvent } from "@/lib/types";
import { cn } from "@/lib/utils";

const icons: Record<ActivityType, LucideIcon> = {
  signup: Building2,
  approval: ShieldCheck,
  subscription: CreditCard,
  redemption: Gift,
  system: ServerCog,
};

export function ActivityFeed({ events, className }: { events: PlatformEvent[]; className?: string }) {
  return (
    <ol className={cn("relative", className)}>
      {events.map((event, index) => {
        const Icon = icons[event.type];
        return (
          <li key={event.id} className="relative flex gap-3.5 pb-5 last:pb-0">
            {index < events.length - 1 ? (
              <span className="absolute top-8 bottom-0 left-[15px] w-px bg-border" aria-hidden="true" />
            ) : null}
            <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full border bg-background text-muted-foreground">
              <Icon className="size-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1 pt-1">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <p className="text-[13px] font-medium">{event.title}</p>
                <time dateTime={event.at} className="text-xs text-muted-foreground">
                  {formatRelative(event.at)}
                </time>
              </div>
              <p className="mt-0.5 text-[13px] text-muted-foreground">{event.description}</p>
              <p className="mt-1 text-xs text-muted-foreground/80">by {event.actor}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
