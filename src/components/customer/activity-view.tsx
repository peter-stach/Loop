"use client";

import { useState } from "react";
import { History } from "lucide-react";

import { GroupedActivity } from "@/components/customer/activity-list";
import { useCustomerStore } from "@/components/customer/customer-store";
import { CustomerPageTitle } from "@/components/customer/page-title";
import { EmptyState } from "@/components/shared/states";
import { FilterSelect } from "@/components/shared/toolbar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatNumber } from "@/lib/format";

type TypeFilter = "all" | "earned" | "redeemed";

export function ActivityView() {
  const { activity, memberships } = useCustomerStore();
  const [type, setType] = useState<TypeFilter>("all");
  const [business, setBusiness] = useState("all");

  const filtered = activity.filter(
    (item) =>
      (business === "all" || item.businessId === business) &&
      (type === "all" || (type === "earned" ? item.points > 0 : item.points < 0)),
  );
  const earned = filtered.filter((item) => item.points > 0).reduce((sum, item) => sum + item.points, 0);
  const spent = filtered.filter((item) => item.points < 0).reduce((sum, item) => sum - item.points, 0);
  const colorFor = (businessId: string) => memberships.find((item) => item.businessId === businessId)?.cardColor ?? "#1E1C1A";

  return (
    <>
      <CustomerPageTitle title="Activity" description="Every point you’ve earned and spent." />
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Tabs value={type} onValueChange={(value) => setType(value as TypeFilter)}>
          <TabsList aria-label="Activity type">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="earned">Earned</TabsTrigger>
            <TabsTrigger value="redeemed">Spent</TabsTrigger>
          </TabsList>
        </Tabs>
        <FilterSelect
          className="sm:w-56"
          label="Business"
          value={business}
          onChange={setBusiness}
          options={[{ value: "all", label: "All businesses" }, ...memberships.map((item) => ({ value: item.businessId, label: item.businessName }))]}
        />
        <p className="text-[13px] text-muted-foreground sm:ml-auto">
          <span className="font-medium text-success tabular">+{formatNumber(earned)}</span> earned ·{" "}
          <span className="font-medium text-foreground tabular">−{formatNumber(spent)}</span> spent
        </p>
      </div>
      {filtered.length === 0 ? (
        <div className="rounded-xl border bg-card">
          <EmptyState
            icon={History}
            title="No activity found"
            description="Nothing matches these filters yet."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setType("all");
                  setBusiness("all");
                }}
              >
                Reset filters
              </Button>
            }
          />
        </div>
      ) : (
        <GroupedActivity items={filtered} colorFor={colorFor} />
      )}
    </>
  );
}
