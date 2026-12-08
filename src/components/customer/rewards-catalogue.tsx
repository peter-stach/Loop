"use client";

import { useState } from "react";
import { Gift, QrCode, Ticket } from "lucide-react";
import { toast } from "sonner";

import { useCustomerStore } from "@/components/customer/customer-store";
import { CustomerPageTitle } from "@/components/customer/page-title";
import { RewardCard } from "@/components/customer/reward-card";
import { ShowCodeDialog } from "@/components/customer/show-code-dialog";
import { EmptyState } from "@/components/shared/states";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDateTime, formatNumber } from "@/lib/format";
import type { Redemption } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RewardsCatalogue() {
  const { rewards, memberships, redemptions, markUsed } = useCustomerStore();
  const [business, setBusiness] = useState("all");
  const [affordableOnly, setAffordableOnly] = useState(false);
  const [codeFor, setCodeFor] = useState<Redemption | null>(null);

  const balanceFor = (businessId: string) => memberships.find((item) => item.businessId === businessId)?.points ?? 0;
  const visible = rewards
    .filter(
      (reward) =>
        (business === "all" || reward.businessId === business) &&
        (!affordableOnly || balanceFor(reward.businessId) >= reward.pointsCost),
    )
    .sort((a, b) => Number(balanceFor(b.businessId) >= b.pointsCost) - Number(balanceFor(a.businessId) >= a.pointsCost) || a.pointsCost - b.pointsCost);
  const ready = redemptions.filter((item) => item.status === "ready").length;

  return (
    <>
      <CustomerPageTitle title="Rewards" description="Spend your points at the places you love." />
      <Tabs defaultValue="available" className="gap-5">
        <TabsList>
          <TabsTrigger value="available">Available</TabsTrigger>
          <TabsTrigger value="mine">
            My rewards
            {ready ? <span className="rounded-full bg-brand px-1.5 text-[11px] text-brand-foreground tabular">{ready}</span> : null}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="available" className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Filter by business">
              {[{ businessId: "all", businessName: "All", cardColor: "" }, ...memberships].map((item) => {
                const active = business === item.businessId;
                return (
                  <button
                    key={item.businessId}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setBusiness(item.businessId)}
                    className={cn(
                      "inline-flex h-8 shrink-0 items-center gap-2 rounded-full border px-3 text-[13px] font-medium transition-colors",
                      active ? "border-foreground bg-foreground text-background" : "bg-card text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.cardColor ? <span className="size-2 rounded-full" style={{ backgroundColor: item.cardColor }} aria-hidden="true" /> : null}
                    {item.businessName}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <Switch id="affordable" checked={affordableOnly} onCheckedChange={setAffordableOnly} />
              <Label htmlFor="affordable" className="text-[13px] font-normal">
                Only what I can afford
              </Label>
            </div>
          </div>
          {visible.length === 0 ? (
            <div className="rounded-xl border bg-card">
              <EmptyState
                icon={Gift}
                title="Nothing to redeem here yet"
                description="Keep collecting points — or turn off the filter to see everything."
                action={<Button variant="outline" onClick={() => setAffordableOnly(false)}>Show all rewards</Button>}
              />
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((reward) => (
                <RewardCard key={reward.id} reward={reward} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="mine">
          {redemptions.length === 0 ? (
            <div className="rounded-xl border bg-card">
              <EmptyState icon={Ticket} title="No rewards redeemed yet" description="Redeemed rewards and their codes will appear here." />
            </div>
          ) : (
            <ul className="divide-y rounded-xl border bg-card">
              {redemptions.map((redemption) => (
                <li key={redemption.id} className="flex flex-wrap items-center gap-3 px-4 py-3.5 sm:px-5">
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium">{redemption.rewardName}</p>
                    <p className="text-xs text-muted-foreground">
                      {redemption.businessName} · {formatNumber(redemption.pointsCost)} pts · {formatDateTime(redemption.at)}
                    </p>
                  </div>
                  <StatusBadge tone={redemption.status === "ready" ? "brand" : "neutral"}>
                    {redemption.status === "ready" ? "Ready to use" : "Used"}
                  </StatusBadge>
                  {redemption.status === "ready" ? (
                    <Button size="sm" variant="outline" onClick={() => setCodeFor(redemption)}>
                      <QrCode />
                      Show code
                    </Button>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </TabsContent>
      </Tabs>

      <ShowCodeDialog
        open={codeFor !== null}
        onOpenChange={(open) => !open && setCodeFor(null)}
        title={codeFor?.rewardName ?? ""}
        subtitle={`Show this code at ${codeFor?.businessName ?? "the counter"}.`}
        code={codeFor?.code ?? ""}
        footnote="Staff mark the reward as used after scanning."
        action={
          <Button
            variant="outline"
            onClick={() => {
              if (!codeFor) return;
              markUsed(codeFor.id);
              toast.success("Reward used — enjoy!");
              setCodeFor(null);
            }}
          >
            Simulate scan at checkout
          </Button>
        }
      />
    </>
  );
}
