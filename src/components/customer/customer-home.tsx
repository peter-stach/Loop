"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ActivityItem } from "@/components/customer/activity-list";
import { useCustomerStore } from "@/components/customer/customer-store";
import { LevelCard } from "@/components/customer/level-card";
import { PointsSummary } from "@/components/customer/points-summary";
import { RewardCard } from "@/components/customer/reward-card";
import { WalletCards } from "@/components/customer/wallet-cards";
import { Button } from "@/components/ui/button";
import { formatDate, REFERENCE_NOW } from "@/lib/format";

function SectionHeading({ title, href, linkLabel }: { title: string; href: string; linkLabel: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>
      <Button variant="ghost" size="sm" asChild className="text-muted-foreground">
        <Link href={href}>
          {linkLabel}
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}

export function CustomerHome() {
  const { profile, rewards, memberships, activity } = useCustomerStore();
  const balanceFor = (businessId: string) => memberships.find((item) => item.businessId === businessId)?.points ?? 0;
  const colorFor = (businessId: string) => memberships.find((item) => item.businessId === businessId)?.cardColor ?? "#1E1C1A";
  const redeemable = rewards
    .filter((reward) => balanceFor(reward.businessId) >= reward.pointsCost)
    .sort((a, b) => b.pointsCost - a.pointsCost)
    .slice(0, 3);

  return (
    <>
      <div className="mb-8">
        <p className="text-[13px] text-muted-foreground">{formatDate(REFERENCE_NOW.toISOString(), "long")}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Good morning, {profile.firstName}</h1>
      </div>

      <div className="mb-12 grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10">
        <WalletCards />
        <div className="space-y-4">
          <PointsSummary />
          <LevelCard />
        </div>
      </div>

      <section className="mb-12">
        <SectionHeading title="Ready to redeem" href="/customer/rewards" linkLabel="All rewards" />
        {redeemable.length === 0 ? (
          <p className="rounded-xl border border-dashed bg-card px-5 py-8 text-center text-[13px] text-muted-foreground">
            Keep collecting — your next reward is close.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {redeemable.map((reward) => (
              <RewardCard key={reward.id} reward={reward} />
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionHeading title="Recent activity" href="/customer/activity" linkLabel="View all" />
        <ul className="divide-y rounded-xl border bg-card">
          {activity.slice(0, 5).map((item) => (
            <ActivityItem key={item.id} item={item} color={colorFor(item.businessId)} />
          ))}
        </ul>
      </section>
    </>
  );
}
