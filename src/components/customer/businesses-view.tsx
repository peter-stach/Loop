"use client";

import { useState } from "react";
import { MapPin, Plus, Store } from "lucide-react";
import { toast } from "sonner";

import { BusinessMark } from "@/components/customer/business-mark";
import { useCustomerStore } from "@/components/customer/customer-store";
import { CustomerPageTitle } from "@/components/customer/page-title";
import { MembershipCard } from "@/components/shared/membership-card";
import { EmptyState } from "@/components/shared/states";
import { SearchInput } from "@/components/shared/toolbar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatDate, formatNumber } from "@/lib/format";
import type { Membership } from "@/lib/types";
import { matchesQuery } from "@/lib/utils";

export function BusinessesView() {
  const { memberships, discover, join, profile } = useCustomerStore();
  const [query, setQuery] = useState("");
  const [cardFor, setCardFor] = useState<Membership | null>(null);

  const mine = memberships.filter((item) => matchesQuery(query, item.businessName, item.category, item.city));
  const nearby = discover.filter((item) => matchesQuery(query, item.name, item.category, item.city));

  return (
    <>
      <CustomerPageTitle title="Businesses" description="Your memberships and new places to collect points.">
        <SearchInput value={query} onChange={setQuery} placeholder="Search businesses" className="sm:w-64" />
      </CustomerPageTitle>

      <section className="mb-10">
        <h2 className="mb-3 text-base font-semibold tracking-tight">Your memberships</h2>
        {mine.length === 0 ? (
          <div className="rounded-xl border bg-card">
            <EmptyState icon={Store} title="No memberships match" description="Try a different search." />
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {mine.map((membership) => (
              <article key={membership.id} className="flex items-center gap-4 rounded-xl border bg-card p-4">
                <BusinessMark name={membership.businessName} color={membership.cardColor} className="size-11 text-sm" />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-medium">{membership.businessName}</h3>
                  <p className="truncate text-xs text-muted-foreground">
                    {membership.category} · {membership.city}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground tabular">{formatNumber(membership.points)} pts</span> · {membership.tier} · since{" "}
                    {formatDate(membership.joinedAt, "short")}
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={() => setCardFor(membership)}>
                  View card
                </Button>
              </article>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-1 text-base font-semibold tracking-tight">Discover nearby</h2>
        <p className="mb-3 text-[13px] text-muted-foreground">LOOP partners near {profile.city}. Join to get a welcome bonus.</p>
        {nearby.length === 0 ? (
          <div className="rounded-xl border bg-card">
            <EmptyState icon={MapPin} title="You’ve joined everything nearby" description="New partners join LOOP every week — check back soon." />
          </div>
        ) : (
          <ul className="divide-y rounded-xl border bg-card">
            {nearby.map((business) => (
              <li key={business.id} className="flex items-center gap-4 px-4 py-3.5 sm:px-5">
                <BusinessMark name={business.name} color={business.cardColor} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium">{business.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {business.category} · {business.city} · {business.distanceKm.toLocaleString("en-GB")} km
                  </p>
                </div>
                <span className="hidden text-xs text-muted-foreground sm:inline">+{business.welcomeBonus} pts welcome bonus</span>
                <Button
                  size="sm"
                  onClick={() => {
                    const membership = join(business.id);
                    if (membership) {
                      toast.success(`Welcome to ${business.name}`, { description: `${business.welcomeBonus} bonus points added to your new card.` });
                    }
                  }}
                >
                  <Plus />
                  Join
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Dialog open={cardFor !== null} onOpenChange={(open) => !open && setCardFor(null)}>
        <DialogContent className="sm:max-w-md">
          {cardFor ? (
            <>
              <DialogHeader>
                <DialogTitle>{cardFor.businessName}</DialogTitle>
                <DialogDescription>Membership card · {cardFor.tier}</DialogDescription>
              </DialogHeader>
              <MembershipCard
                data={{
                  businessName: cardFor.businessName,
                  programName: cardFor.city,
                  memberName: `${profile.firstName} ${profile.lastName}`,
                  tier: cardFor.tier,
                  points: cardFor.points,
                  cardNumber: cardFor.cardNumber,
                  color: cardFor.cardColor,
                }}
              />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
