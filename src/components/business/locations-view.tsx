"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, MapPin, MoreHorizontal, Pause, Pencil, Play, Plus, Trash2, UserRound } from "lucide-react";
import { toast } from "sonner";

import { LocationDialog, type LocationInput } from "@/components/business/location-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { PageHeader } from "@/components/shared/page-header";
import { Panel } from "@/components/shared/panel";
import { EmptyState } from "@/components/shared/states";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatNumber } from "@/lib/format";
import type { Location } from "@/lib/types";

export function LocationsView({ initialLocations, limit }: { initialLocations: Location[]; limit: number | null }) {
  const [locations, setLocations] = useState(initialLocations);
  const [dialog, setDialog] = useState<{ open: boolean; location: Location | null }>({ open: false, location: null });
  const [removeTarget, setRemoveTarget] = useState<Location | null>(null);
  const atLimit = limit !== null && locations.length >= limit;
  const totalVisits = locations.reduce((sum, location) => sum + location.monthlyVisits, 0) || 1;

  const save = (input: LocationInput) => {
    if (dialog.location) {
      const id = dialog.location.id;
      setLocations((current) => current.map((item) => (item.id === id ? { ...item, ...input } : item)));
      toast.success(`${input.name} updated`);
    } else {
      setLocations((current) => [
        ...current,
        { ...input, id: `loc_${Date.now()}`, staff: 0, members: 0, monthlyVisits: 0, status: "open" },
      ]);
      toast.success(`${input.name} added`, { description: "Download the staff app to start scanning cards." });
    }
  };

  return (
    <>
      <PageHeader
        title="Locations"
        description={
          limit === null
            ? `${locations.length} locations`
            : `${locations.length} of ${limit} locations used on your plan.`
        }
        actions={
          atLimit ? (
            <Button variant="outline" asChild>
              <Link href="/business/subscription">Upgrade for more locations</Link>
            </Button>
          ) : (
            <Button onClick={() => setDialog({ open: true, location: null })}>
              <Plus />
              Add location
            </Button>
          )
        }
      />

      {locations.length === 0 ? (
        <Panel>
          <EmptyState
            icon={MapPin}
            title="No locations yet"
            description="Add your first shop to start recording visits."
            action={
              <Button onClick={() => setDialog({ open: true, location: null })}>
                <Plus />
                Add location
              </Button>
            }
          />
        </Panel>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {locations.map((location) => (
            <Panel key={location.id} className="flex flex-col animate-fade-in">
              <div className="flex items-start justify-between gap-3 p-5 pb-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate font-medium">{location.name}</h2>
                    <StatusBadge tone={location.status === "open" ? "success" : "neutral"}>
                      {location.status === "open" ? "Open" : "Paused"}
                    </StatusBadge>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-[13px] text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0" />
                    <span className="truncate">
                      {location.address}, {location.city}
                    </span>
                  </p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${location.name}`}>
                      <MoreHorizontal />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuItem onSelect={() => setDialog({ open: true, location })}>
                      <Pencil />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onSelect={() => {
                        const next = location.status === "open" ? "paused" : "open";
                        setLocations((current) => current.map((item) => (item.id === location.id ? { ...item, status: next } : item)));
                        toast(`${location.name} ${next === "open" ? "reopened" : "paused"}`);
                      }}
                    >
                      {location.status === "open" ? <Pause /> : <Play />}
                      {location.status === "open" ? "Pause earning" : "Resume earning"}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive" onSelect={() => setRemoveTarget(location)}>
                      <Trash2 />
                      Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <dl className="grid grid-cols-3 border-y text-center">
                {[
                  { label: "Members", value: location.members },
                  { label: "Visits / mo", value: location.monthlyVisits },
                  { label: "Staff", value: location.staff },
                ].map((item, index) => (
                  <div key={item.label} className={index > 0 ? "border-l px-3 py-3" : "px-3 py-3"}>
                    <dt className="text-xs text-muted-foreground">{item.label}</dt>
                    <dd className="mt-0.5 font-semibold tabular">{formatNumber(item.value)}</dd>
                  </div>
                ))}
              </dl>
              <div className="space-y-2.5 p-5 pt-4 text-[13px]">
                <p className="flex items-center gap-2 text-muted-foreground">
                  <UserRound className="size-3.5" />
                  {location.manager || "No manager assigned"}
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="size-3.5" />
                  {location.openingHours}
                </p>
                <div className="pt-2">
                  <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
                    <span>Share of visits</span>
                    <span className="tabular">{((location.monthlyVisits / totalVisits) * 100).toFixed(0)}%</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-brand" style={{ width: `${(location.monthlyVisits / totalVisits) * 100}%` }} />
                  </div>
                </div>
              </div>
            </Panel>
          ))}
        </div>
      )}

      <LocationDialog
        open={dialog.open}
        location={dialog.location}
        onOpenChange={(open) => setDialog((current) => ({ ...current, open }))}
        onSave={save}
      />
      <ConfirmDialog
        open={removeTarget !== null}
        onOpenChange={(open) => !open && setRemoveTarget(null)}
        title={`Remove ${removeTarget?.name ?? "location"}?`}
        description="Historical transactions are kept. Staff accounts assigned to this location will be unassigned."
        confirmLabel="Remove location"
        destructive
        onConfirm={() => {
          if (!removeTarget) return;
          setLocations((current) => current.filter((item) => item.id !== removeTarget.id));
          toast(`${removeTarget.name} removed`);
        }}
      />
    </>
  );
}
