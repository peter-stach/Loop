"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, QrCode, Wallet } from "lucide-react";
import { toast } from "sonner";

import { useCustomerStore } from "@/components/customer/customer-store";
import { ShowCodeDialog } from "@/components/customer/show-code-dialog";
import { MembershipCard } from "@/components/shared/membership-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function WalletCards() {
  const { memberships, profile } = useCustomerStore();
  const [index, setIndex] = useState(0);
  const [codeOpen, setCodeOpen] = useState(false);
  const safeIndex = Math.min(index, memberships.length - 1);
  const membership = memberships[safeIndex];
  if (!membership) return null;

  const go = (delta: number) => setIndex((safeIndex + delta + memberships.length) % memberships.length);

  return (
    <div>
      <div className="relative">
        {/* Stacked edges hint at the other passes in the wallet. */}
        <div className="absolute inset-x-6 -bottom-2 h-full rounded-2xl bg-foreground/[0.06]" aria-hidden="true" />
        <div className="absolute inset-x-3 -bottom-1 h-full rounded-2xl bg-foreground/[0.08]" aria-hidden="true" />
        <div key={membership.id} className="relative animate-fade-in">
          <MembershipCard
            data={{
              businessName: membership.businessName,
              programName: membership.city,
              memberName: `${profile.firstName} ${profile.lastName}`,
              tier: membership.tier,
              points: membership.points,
              cardNumber: membership.cardNumber,
              color: membership.cardColor,
            }}
          />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <Button variant="outline" size="icon" onClick={() => go(-1)} aria-label="Previous card">
          <ChevronLeft />
        </Button>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Membership cards">
          {memberships.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === safeIndex}
              aria-label={item.businessName}
              onClick={() => setIndex(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === safeIndex ? "w-6 bg-foreground" : "w-1.5 bg-foreground/20 hover:bg-foreground/40",
              )}
            />
          ))}
        </div>
        <Button variant="outline" size="icon" onClick={() => go(1)} aria-label="Next card">
          <ChevronRight />
        </Button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button size="lg" onClick={() => setCodeOpen(true)}>
          <QrCode />
          Show code
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() =>
            toast("Wallet passes are coming soon", {
              description: "You’ll be able to add every LOOP card to Apple Wallet and Google Wallet.",
            })
          }
        >
          <Wallet />
          Add to Wallet
        </Button>
      </div>

      <ShowCodeDialog
        open={codeOpen}
        onOpenChange={setCodeOpen}
        title={membership.businessName}
        subtitle="Show this code at checkout to collect points."
        code={membership.cardNumber}
        footnote="Brightness is increased automatically in the app."
      />
    </div>
  );
}
