"use client";

import { useState } from "react";
import { Check, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";

import { tierDotClass } from "@/components/business/tier-badge";
import { TierDialog } from "@/components/business/tier-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Field } from "@/components/shared/field";
import { MembershipCard } from "@/components/shared/membership-card";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { SaveBar } from "@/components/shared/save-bar";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useDraft } from "@/hooks/use-draft";
import { formatNumber } from "@/lib/format";
import type { LoyaltyProgram, Tier } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProgramEditor({
  program,
  businessName,
  colors,
}: {
  program: LoyaltyProgram;
  businessName: string;
  colors: readonly { id: string; label: string; value: string }[];
}) {
  const { draft, update, dirty, saving, save, discard } = useDraft(program, { successMessage: "Program updated" });
  const [tierDialog, setTierDialog] = useState<{ open: boolean; tier: Tier | null }>({ open: false, tier: null });
  const [deleteTarget, setDeleteTarget] = useState<Tier | null>(null);
  const tiers = [...draft.tiers].sort((a, b) => a.minXp - b.minXp);
  const nameError = draft.name.trim() ? undefined : "Program name is required";

  const saveTier = (input: Omit<Tier, "id">) => {
    const editing = tierDialog.tier;
    update(
      "tiers",
      editing
        ? draft.tiers.map((tier) => (tier.id === editing.id ? { ...tier, ...input } : tier))
        : [...draft.tiers, { ...input, id: `tier_${input.name.toLowerCase().replace(/\W+/g, "_")}_${draft.tiers.length}` }],
    );
  };

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Panel>
            <PanelHeader title="Program details" description="How your program is presented to customers." />
            <PanelBody className="space-y-5">
              <div className="flex items-center justify-between gap-4 rounded-md border bg-surface px-4 py-3">
                <div>
                  <p className="text-[13px] font-medium">Program status</p>
                  <p className="text-xs text-muted-foreground">
                    {draft.active ? "Customers can join, earn and redeem." : "Paused — earning and redemptions are disabled."}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge tone={draft.active ? "success" : "neutral"}>{draft.active ? "Live" : "Paused"}</StatusBadge>
                  <Switch checked={draft.active} onCheckedChange={(checked) => update("active", checked)} aria-label="Program active" />
                </div>
              </div>
              <Field id="program-name" label="Program name" error={nameError}>
                <Input id="program-name" value={draft.name} onChange={(e) => update("name", e.target.value)} aria-invalid={!!nameError} />
              </Field>
              <Field id="program-description" label="Short description" description={`${draft.description.length}/140 characters`}>
                <Textarea
                  id="program-description"
                  rows={3}
                  maxLength={140}
                  value={draft.description}
                  onChange={(e) => update("description", e.target.value)}
                />
              </Field>
              <fieldset>
                <legend className="mb-2 text-[13px] font-medium">Card colour</legend>
                <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Card colour">
                  {colors.map((color) => {
                    const selected = draft.cardColor === color.value;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={color.label}
                        onClick={() => update("cardColor", color.value)}
                        className={cn(
                          "flex size-8 items-center justify-center rounded-full ring-offset-2 ring-offset-background transition-shadow outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                          selected && "ring-2 ring-foreground",
                        )}
                        style={{ backgroundColor: color.value }}
                      >
                        {selected ? <Check className="size-4 text-white" /> : null}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </PanelBody>
          </Panel>

          <Panel>
            <PanelHeader
              title="Tiers"
              description="Members level up as they collect XP. Higher tiers earn points faster."
              action={
                <Button variant="outline" size="sm" onClick={() => setTierDialog({ open: true, tier: null })} disabled={tiers.length >= 5}>
                  <Plus />
                  Add tier
                </Button>
              }
            />
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tier</TableHead>
                  <TableHead className="text-right">From</TableHead>
                  <TableHead className="text-right">Multiplier</TableHead>
                  <TableHead className="hidden md:table-cell">Perks</TableHead>
                  <TableHead className="w-10">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tiers.map((tier, index) => (
                  <TableRow key={tier.id}>
                    <TableCell>
                      <span className="inline-flex items-center gap-2 font-medium">
                        <span className={cn("size-2 rounded-full", tierDotClass(tiers, tier.id))} />
                        {tier.name}
                      </span>
                    </TableCell>
                    <TableCell className="text-right tabular">{formatNumber(tier.minXp)} XP</TableCell>
                    <TableCell className="text-right tabular">{tier.multiplier.toFixed(2)}×</TableCell>
                    <TableCell className="hidden max-w-xs truncate text-muted-foreground md:table-cell">{tier.perks || "—"}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${tier.name}`}>
                            <MoreHorizontal />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem onSelect={() => setTierDialog({ open: true, tier })}>
                            <Pencil />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem variant="destructive" disabled={index === 0} onSelect={() => setDeleteTarget(tier)}>
                            <Trash2 />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Panel>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">Live preview</p>
          <MembershipCard
            data={{
              businessName,
              programName: draft.name || "Untitled program",
              memberName: "Lena Horváth",
              tier: tiers.at(-1)?.name ?? "Member",
              points: 1240,
              cardNumber: "4821 0093 7710",
              color: draft.cardColor,
            }}
          />
          <p className="mt-4 text-[13px] text-muted-foreground">
            This is how members see your card in the LOOP app. Wallet passes use the same design.
          </p>
        </aside>
      </div>

      <TierDialog
        open={tierDialog.open}
        tier={tierDialog.tier}
        existing={draft.tiers}
        onOpenChange={(open) => setTierDialog((current) => ({ ...current, open }))}
        onSave={saveTier}
      />
      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`Delete ${deleteTarget?.name ?? "tier"}?`}
        description="Members in this tier move to the next lower tier when you save. Their points are not affected."
        confirmLabel="Delete tier"
        destructive
        onConfirm={() => deleteTarget && update("tiers", draft.tiers.filter((tier) => tier.id !== deleteTarget.id))}
      />
      <SaveBar visible={dirty} saving={saving} onSave={save} onDiscard={discard} disabled={!!nameError} />
    </>
  );
}
