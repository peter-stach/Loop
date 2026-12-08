"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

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
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatCurrency, formatNumber, REFERENCE_NOW } from "@/lib/format";
import type { Location, Member, Transaction } from "@/lib/types";

export function RecordPurchaseDialog({
  members,
  locations,
  pointsPerEuro,
  onRecorded,
}: {
  members: Pick<Member, "id" | "name">[];
  locations: Pick<Location, "id" | "name">[];
  pointsPerEuro: number;
  onRecorded?: (transaction: Transaction) => void;
}) {
  const [open, setOpen] = useState(false);
  const [memberId, setMemberId] = useState("");
  const [locationId, setLocationId] = useState(locations[0]?.id ?? "");
  const [amount, setAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const numericAmount = Number(amount.replace(",", "."));
  const amountValid = Number.isFinite(numericAmount) && numericAmount > 0 && numericAmount <= 1000;
  const points = amountValid ? Math.floor(numericAmount * pointsPerEuro) : 0;
  const member = members.find((item) => item.id === memberId);

  const reset = () => {
    setMemberId("");
    setAmount("");
    setSubmitted(false);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (!member || !amountValid || !locationId) return;
    const transaction: Transaction = {
      id: `txn_${Date.now().toString(36).toUpperCase()}`,
      at: new Date(Math.max(Date.now(), REFERENCE_NOW.getTime())).toISOString(),
      memberId: member.id,
      memberName: member.name,
      type: "earn",
      locationId,
      amount: numericAmount,
      points,
      description: "Purchase recorded in portal",
    };
    onRecorded?.(transaction);
    toast.success(`${formatNumber(points)} points awarded to ${member.name}`, {
      description: `${formatCurrency(numericAmount, { precise: true })} purchase recorded`,
    });
    setOpen(false);
    reset();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button>
          <Plus />
          Record purchase
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={submit} className="grid gap-5" noValidate>
          <DialogHeader>
            <DialogTitle>Record a purchase</DialogTitle>
            <DialogDescription>Award points manually, e.g. when the card wasn’t scanned at checkout.</DialogDescription>
          </DialogHeader>
          <Field id="purchase-member" label="Customer" error={submitted && !member ? "Choose a customer" : undefined}>
            <Select value={memberId} onValueChange={setMemberId}>
              <SelectTrigger id="purchase-member" className="w-full" aria-invalid={submitted && !member}>
                <SelectValue placeholder="Select a customer" />
              </SelectTrigger>
              <SelectContent>
                {members.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field
              id="purchase-amount"
              label="Amount (€)"
              error={submitted && !amountValid ? "Enter an amount between €0.01 and €1,000" : undefined}
            >
              <Input
                id="purchase-amount"
                inputMode="decimal"
                placeholder="8.50"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                aria-invalid={submitted && !amountValid}
              />
            </Field>
            <Field id="purchase-location" label="Location">
              <Select value={locationId} onValueChange={setLocationId}>
                <SelectTrigger id="purchase-location" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <div className="flex items-center justify-between rounded-md border bg-surface px-4 py-3 text-[13px]">
            <span className="text-muted-foreground">Points to award</span>
            <span className="text-base font-semibold tabular">{formatNumber(points)}</span>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Award points</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
