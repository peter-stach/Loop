"use client";

import { useState } from "react";
import { Activity } from "lucide-react";

import { ActivityFeed } from "@/components/admin/activity-feed";
import { Panel, PanelBody } from "@/components/shared/panel";
import { EmptyState } from "@/components/shared/states";
import { SearchInput, Toolbar } from "@/components/shared/toolbar";
import { activityTypeMeta } from "@/lib/labels";
import type { ActivityType, PlatformEvent } from "@/lib/types";
import { cn, matchesQuery } from "@/lib/utils";

export function ActivityLog({ events }: { events: PlatformEvent[] }) {
  const [query, setQuery] = useState("");
  const [types, setTypes] = useState<ActivityType[]>([]);

  const toggle = (type: ActivityType) =>
    setTypes((current) => (current.includes(type) ? current.filter((t) => t !== type) : [...current, type]));

  const filtered = events.filter(
    (event) => (types.length === 0 || types.includes(event.type)) && matchesQuery(query, event.title, event.description, event.actor),
  );

  return (
    <Panel>
      <Toolbar className="flex-wrap">
        <SearchInput value={query} onChange={setQuery} placeholder="Search events" />
        <div className="flex flex-wrap gap-1.5 sm:ml-auto" role="group" aria-label="Filter by event type">
          {(Object.keys(activityTypeMeta) as ActivityType[]).map((type) => {
            const active = types.includes(type);
            return (
              <button
                key={type}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(type)}
                className={cn(
                  "h-7 rounded-full border px-3 text-xs font-medium transition-colors",
                  active ? "border-foreground bg-foreground text-background" : "text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                )}
              >
                {activityTypeMeta[type].label}
              </button>
            );
          })}
        </div>
      </Toolbar>
      <PanelBody className="pt-5">
        {filtered.length === 0 ? (
          <EmptyState icon={Activity} title="No events found" description="Try removing a filter or searching for something else." />
        ) : (
          <ActivityFeed events={filtered} />
        )}
      </PanelBody>
    </Panel>
  );
}
