"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatNumber } from "@/lib/format";

const reasons = ["Missed scan at checkout", "Goodwill gesture", "Correction of an error", "Other"];

export function AdjustPointsDialog({
  balance,
  onAdjust,
  disabled,
}: {
  balance: number;
  onAdjust: (delta: number, reason: string) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [direction, setDirection] = useState<"add" | "remove">("add");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState(reasons[0]);
  const [submitted, setSubmitted] = useState(false);

  const value = Number(amount);
  const error = !/^\d+$/.test(amount) || value <= 0
    ? "Enter a whole number of points"
    : direction === "remove" && value > balance
      ? `Cannot remove more than the current balance (${formatNumber(balance)})`
      : value > 10_000
        ? "Maximum 10,000 points per adjustment"
        : undefined;
  const newBalance = balance + (error ? 0 : direction === "add" ? value : -value);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          setAmount("");
          setSubmitted(false);
          setDirection("add");
        }
      }}
    >
      <DialogTrigger asChild>
        <Button disabled={disabled}>
          <SlidersHorizontal />
          Adjust points
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form
          noValidate
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
            if (error) return;
            onAdjust(direction === "add" ? value : -value, reason);
            setOpen(false);
            setAmount("");
            setSubmitted(false);
          }}
        >
          <DialogHeader>
            <DialogTitle>Adjust points</DialogTitle>
            <DialogDescription>Adjustments are logged with your name and visible in the customer’s history.</DialogDescription>
          </DialogHeader>
          <Tabs value={direction} onValueChange={(next) => setDirection(next as "add" | "remove")}>
            <TabsList className="w-full">
              <TabsTrigger value="add">Add points</TabsTrigger>
              <TabsTrigger value="remove">Remove points</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="grid grid-cols-2 gap-4">
            <Field id="adjust-amount" label="Points" error={submitted ? error : undefined}>
              <Input id="adjust-amount" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="100" aria-invalid={submitted && !!error} />
            </Field>
            <Field id="adjust-reason" label="Reason">
              <Select value={reason} onValueChange={setReason}>
                <SelectTrigger id="adjust-reason" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {reasons.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <div className="flex items-center justify-between rounded-md border bg-surface px-4 py-3 text-[13px]">
            <span className="text-muted-foreground">New balance</span>
            <span className="font-semibold tabular">
              {formatNumber(balance)} → {formatNumber(newBalance)}
            </span>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Apply adjustment</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
