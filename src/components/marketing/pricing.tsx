"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from "@/lib/format";
import type { BillingCycle, Plan } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Pricing({ plans }: { plans: Plan[] }) {
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  return (
    <>
      <div className="mb-10 flex justify-center">
        <Tabs value={cycle} onValueChange={(value) => setCycle(value as BillingCycle)}>
          <TabsList aria-label="Billing cycle">
            <TabsTrigger value="monthly" className="px-4">Monthly</TabsTrigger>
            <TabsTrigger value="yearly" className="px-4">
              Yearly <span className="text-xs font-normal text-brand-strong">2 months free</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => {
          const monthly = cycle === "monthly" ? plan.priceMonthly : plan.priceYearly / 12;
          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-xl border bg-card p-7",
                plan.highlighted && "border-foreground/80 shadow-[0_16px_40px_-24px_rgb(0_0_0/0.3)]",
              )}
            >
              {plan.highlighted ? (
                <span className="absolute -top-3 left-7 rounded-full bg-foreground px-2.5 py-1 text-[11px] font-medium text-background">
                  Most popular
                </span>
              ) : null}
              <h3 className="text-base font-semibold">{plan.name}</h3>
              <p className="mt-1 min-h-10 text-[13px] text-muted-foreground">{plan.description}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight tabular">
                  {formatCurrency(monthly, { precise: !Number.isInteger(monthly) })}
                </span>
                <span className="text-[13px] text-muted-foreground">/ month</span>
              </p>
              <p className="mt-1 h-4 text-xs text-muted-foreground">
                {cycle === "yearly" ? `${formatCurrency(plan.priceYearly)} billed yearly` : "Billed monthly, cancel anytime"}
              </p>
              <Button className="mt-6" size="lg" variant={plan.highlighted ? "default" : "outline"} asChild>
                <Link href={`/register?plan=${plan.id}`}>Start free trial</Link>
              </Button>
              <ul className="mt-7 space-y-2.5 border-t pt-6 text-[13px]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-center text-[13px] text-muted-foreground">
        All prices exclude VAT. 14-day free trial on every plan — no credit card required.
      </p>
    </>
  );
}
