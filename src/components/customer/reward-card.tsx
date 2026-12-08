"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import { RewardIcon } from "@/components/business/reward-icon";
import { useCustomerStore } from "@/components/customer/customer-store";
import { PseudoQr } from "@/components/shared/pseudo-qr";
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
import { Progress } from "@/components/ui/progress";
import { formatNumber } from "@/lib/format";
import type { CustomerReward, Redemption } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RewardCard({ reward, className }: { reward: CustomerReward; className?: string }) {
  const { memberships, redeem } = useCustomerStore();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [result, setResult] = useState<Redemption | null>(null);
  const membership = memberships.find((item) => item.businessId === reward.businessId);
  const balance = membership?.points ?? 0;
  const affordable = balance >= reward.pointsCost;

  return (
    <article className={cn("flex flex-col rounded-xl border bg-card p-4 transition-shadow hover:shadow-sm", className)}>
      <div className="flex items-start gap-3">
        <RewardIcon category={reward.category} />
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 truncate text-xs text-muted-foreground">
            {membership ? <span className="size-1.5 rounded-full" style={{ backgroundColor: membership.cardColor }} aria-hidden="true" /> : null}
            {reward.businessName}
          </p>
          <h3 className="mt-0.5 text-sm leading-snug font-medium">{reward.name}</h3>
        </div>
      </div>
      <p className="mt-2 line-clamp-2 text-[13px] text-muted-foreground">{reward.description}</p>
      <div className="mt-auto pt-4">
        {affordable ? null : (
          <div className="mb-3 space-y-1.5">
            <Progress value={(balance / reward.pointsCost) * 100} className="h-1" indicatorClassName="bg-brand" aria-label="Points progress" />
            <p className="text-xs text-muted-foreground tabular">{formatNumber(reward.pointsCost - balance)} more points needed</p>
          </div>
        )}
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold tabular">
            {formatNumber(reward.pointsCost)} <span className="text-xs font-normal text-muted-foreground">pts</span>
          </p>
          <Button size="sm" variant={affordable ? "default" : "outline"} disabled={!affordable} onClick={() => setConfirmOpen(true)}>
            Redeem
          </Button>
        </div>
      </div>

      <Dialog
        open={confirmOpen}
        onOpenChange={(open) => {
          setConfirmOpen(open);
          if (!open) setResult(null);
        }}
      >
        <DialogContent className="sm:max-w-sm">
          {result ? (
            <>
              <DialogHeader className="items-center text-center sm:text-center">
                <CheckCircle2 className="size-8 text-success" />
                <DialogTitle>Enjoy your {result.rewardName.toLowerCase()}</DialogTitle>
                <DialogDescription>Show this code at {result.businessName}. It’s also saved under My rewards.</DialogDescription>
              </DialogHeader>
              <div className="mx-auto rounded-xl border bg-white p-3 text-neutral-900">
                <PseudoQr value={result.code} className="size-36" />
              </div>
              <p className="text-center font-mono text-lg font-medium tracking-[0.2em]">{result.code}</p>
              <DialogFooter>
                <DialogClose asChild>
                  <Button className="w-full">Done</Button>
                </DialogClose>
              </DialogFooter>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Redeem {reward.name}?</DialogTitle>
                <DialogDescription>
                  {formatNumber(reward.pointsCost)} points will be deducted from your {reward.businessName} balance.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-between rounded-md border bg-surface px-4 py-3 text-[13px]">
                <span className="text-muted-foreground">Balance after redemption</span>
                <span className="font-medium tabular">{formatNumber(balance - reward.pointsCost)} pts</span>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button onClick={() => setResult(redeem(reward.id))}>Redeem now</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </article>
  );
}
