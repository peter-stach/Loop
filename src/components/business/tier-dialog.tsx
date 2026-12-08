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
import { Textarea } from "@/components/ui/textarea";
import type { Tier } from "@/lib/types";

type TierInput = Omit<Tier, "id">;

export function TierDialog({
  open,
  onOpenChange,
  tier,
  existing,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tier: Tier | null;
  existing: Tier[];
  onSave: (input: TierInput) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {open ? (
          <TierForm
            key={tier?.id ?? "new"}
            tier={tier}
            existing={existing}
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

function TierForm({ tier, existing, onSave }: { tier: Tier | null; existing: Tier[]; onSave: (input: TierInput) => void }) {
  const [name, setName] = useState(tier?.name ?? "");
  const [minXp, setMinXp] = useState(String(tier?.minXp ?? ""));
  const [multiplier, setMultiplier] = useState(String(tier?.multiplier ?? "1.75"));
  const [perks, setPerks] = useState(tier?.perks ?? "");
  const [submitted, setSubmitted] = useState(false);

  const others = existing.filter((item) => item.id !== tier?.id);
  const errors = {
    name: !name.trim()
      ? "Name is required"
      : others.some((item) => item.name.toLowerCase() === name.trim().toLowerCase())
        ? "A tier with this name already exists"
        : undefined,
    minXp:
      !/^\d+$/.test(minXp) ? "Enter a whole number" : others.some((item) => item.minXp === Number(minXp)) ? "Another tier starts at this XP" : undefined,
    multiplier: !(Number(multiplier) >= 1 && Number(multiplier) <= 5) ? "Between 1.0× and 5.0×" : undefined,
  };
  const valid = !errors.name && !errors.minXp && !errors.multiplier;

  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        if (valid) onSave({ name: name.trim(), minXp: Number(minXp), multiplier: Number(multiplier), perks: perks.trim() });
      }}
    >
      <DialogHeader>
        <DialogTitle>{tier ? `Edit ${tier.name}` : "Add tier"}</DialogTitle>
        <DialogDescription>Members move up automatically once they reach the XP threshold.</DialogDescription>
      </DialogHeader>
      <Field id="tier-name" label="Name" error={submitted ? errors.name : undefined}>
        <Input id="tier-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Platinum" aria-invalid={submitted && !!errors.name} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field id="tier-xp" label="Starts at (XP)" error={submitted ? errors.minXp : undefined}>
          <Input id="tier-xp" inputMode="numeric" value={minXp} onChange={(e) => setMinXp(e.target.value)} placeholder="3000" aria-invalid={submitted && !!errors.minXp} />
        </Field>
        <Field id="tier-multiplier" label="Points multiplier" error={submitted ? errors.multiplier : undefined}>
          <Input id="tier-multiplier" inputMode="decimal" value={multiplier} onChange={(e) => setMultiplier(e.target.value)} aria-invalid={submitted && !!errors.multiplier} />
        </Field>
      </div>
      <Field id="tier-perks" label="Perks" description="Shown to customers in the LOOP app.">
        <Textarea id="tier-perks" rows={3} value={perks} onChange={(e) => setPerks(e.target.value)} placeholder="Free upgrade on every drink" />
      </Field>
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </DialogClose>
        <Button type="submit">{tier ? "Save tier" : "Add tier"}</Button>
      </DialogFooter>
    </form>
  );
}
