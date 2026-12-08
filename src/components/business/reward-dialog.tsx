"use client";

import { useState } from "react";

import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { rewardCategoryLabels } from "@/lib/labels";
import type { Reward, RewardCategory, Tier } from "@/lib/types";

export type RewardInput = Omit<Reward, "id" | "redemptions">;

export function RewardDialog({
  open,
  onOpenChange,
  reward,
  tiers,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reward: Reward | null;
  tiers: Tier[];
  onSave: (input: RewardInput) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {open ? (
          <RewardForm
            key={reward?.id ?? "new"}
            reward={reward}
            tiers={tiers}
            onSave={(input) => {
              onSave(input);
              onOpenChange(false);
            }}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function RewardForm({ reward, tiers, onSave }: { reward: Reward | null; tiers: Tier[]; onSave: (input: RewardInput) => void }) {
  const [name, setName] = useState(reward?.name ?? "");
  const [description, setDescription] = useState(reward?.description ?? "");
  const [pointsCost, setPointsCost] = useState(reward ? String(reward.pointsCost) : "");
  const [category, setCategory] = useState<RewardCategory>(reward?.category ?? "drink");
  const [limited, setLimited] = useState(reward?.stock !== null && reward?.stock !== undefined);
  const [stock, setStock] = useState(reward?.stock != null ? String(reward.stock) : "50");
  const [minTier, setMinTier] = useState(reward?.minTier ?? "all");
  const [active, setActive] = useState(reward ? reward.status === "active" : true);
  const [submitted, setSubmitted] = useState(false);

  const errors = {
    name: name.trim().length < 3 ? "Use at least 3 characters" : undefined,
    pointsCost: !/^\d+$/.test(pointsCost) || Number(pointsCost) < 10 ? "Minimum 10 points" : undefined,
    stock: limited && !/^\d+$/.test(stock) ? "Enter a whole number" : undefined,
  };
  const valid = !errors.name && !errors.pointsCost && !errors.stock;

  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        if (!valid) return;
        onSave({
          name: name.trim(),
          description: description.trim(),
          pointsCost: Number(pointsCost),
          category,
          stock: limited ? Number(stock) : null,
          minTier: minTier === "all" ? undefined : minTier,
          status: reward?.status === "archived" && !active ? "archived" : active ? "active" : "draft",
        });
      }}
    >
      <DialogHeader>
        <DialogTitle>{reward ? "Edit reward" : "New reward"}</DialogTitle>
        <DialogDescription>Rewards appear in the customer app as soon as they’re active.</DialogDescription>
      </DialogHeader>
      <Field id="reward-name" label="Name" error={submitted ? errors.name : undefined}>
        <Input id="reward-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Free flat white" aria-invalid={submitted && !!errors.name} />
      </Field>
      <Field id="reward-description" label="Description">
        <Textarea id="reward-description" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What the customer receives and any conditions." />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="reward-cost" label="Cost in points" error={submitted ? errors.pointsCost : undefined}>
          <Input id="reward-cost" inputMode="numeric" value={pointsCost} onChange={(e) => setPointsCost(e.target.value)} placeholder="180" aria-invalid={submitted && !!errors.pointsCost} />
        </Field>
        <Field id="reward-category" label="Category">
          <Select value={category} onValueChange={(value) => setCategory(value as RewardCategory)}>
            <SelectTrigger id="reward-category" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(rewardCategoryLabels).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="reward-tier" label="Available to">
          <Select value={minTier} onValueChange={setMinTier}>
            <SelectTrigger id="reward-tier" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All members</SelectItem>
              {tiers.slice(1).map((tier) => (
                <SelectItem key={tier.id} value={tier.id}>
                  {tier.name} and above
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field id="reward-stock" label="Stock" error={submitted ? errors.stock : undefined}>
          <div className="flex items-center gap-3">
            <Switch checked={limited} onCheckedChange={setLimited} aria-label="Limit stock" />
            {limited ? (
              <Input id="reward-stock" inputMode="numeric" value={stock} onChange={(e) => setStock(e.target.value)} className="tabular" aria-invalid={submitted && !!errors.stock} />
            ) : (
              <span className="text-[13px] text-muted-foreground">Unlimited</span>
            )}
          </div>
        </Field>
      </div>
      <label className="flex items-center justify-between gap-4 rounded-md border bg-surface px-4 py-3">
        <span>
          <span className="block text-[13px] font-medium">Publish immediately</span>
          <span className="block text-xs text-muted-foreground">Turn off to save as a draft.</span>
        </span>
        <Switch checked={active} onCheckedChange={setActive} />
      </label>
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </DialogClose>
        <Button type="submit">{reward ? "Save changes" : "Create reward"}</Button>
      </DialogFooter>
    </form>
  );
}
