"use client";

import { useMemo, useState } from "react";
import { Building2 } from "lucide-react";
import { toast } from "sonner";

import { BusinessSheet } from "@/components/admin/business-sheet";
import { ExportButton } from "@/components/shared/export-button";
import { OnboardingMeter } from "@/components/admin/onboarding";
import { Pagination } from "@/components/shared/pagination";
import { Panel } from "@/components/shared/panel";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { EmptyState } from "@/components/shared/states";
import { StatusBadge, Tag } from "@/components/shared/status-badge";
import { FilterSelect, SearchInput, Toolbar } from "@/components/shared/toolbar";
import { UnderlineTabsList, UnderlineTabsTrigger } from "@/components/shared/underline-tabs";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { usePagination } from "@/hooks/use-pagination";
import { formatCurrency, formatDate, formatNumber } from "@/lib/format";
import { businessStatusMeta, planLabels } from "@/lib/labels";
import type { BusinessStatus, PlatformBusiness } from "@/lib/types";
import { matchesQuery } from "@/lib/utils";

const statusTabs: { value: BusinessStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "onboarding", label: "Onboarding" },
  { value: "suspended", label: "Suspended" },
];

const statusToasts: Record<BusinessStatus, string> = {
  active: "is now live",
  onboarding: "was approved and moved to onboarding",
  suspended: "was suspended",
  rejected: "application was rejected",
  pending: "application was reopened",
};

export function BusinessesView({ initialBusinesses }: { initialBusinesses: PlatformBusiness[] }) {
  const [businesses, setBusinesses] = useState(initialBusinesses);
  const [status, setStatus] = useState<BusinessStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState("all");
  const [country, setCountry] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const countries = useMemo(
    () => [...new Set(businesses.map((business) => business.country))].sort(),
    [businesses],
  );

  const filtered = businesses.filter(
    (business) =>
      (status === "all" || business.status === status) &&
      (plan === "all" || business.plan === plan) &&
      (country === "all" || business.country === country) &&
      matchesQuery(query, business.name, business.city, business.owner.name, business.category),
  );
  const { pageItems, ...pagination } = usePagination(filtered, 10);
  const selected = businesses.find((business) => business.id === selectedId) ?? null;

  const updateStatus = (id: string, next: BusinessStatus) => {
    setBusinesses((current) =>
      current.map((business) =>
        business.id === id
          ? {
              ...business,
              status: next,
              onboarding:
                next === "onboarding"
                  ? business.onboarding.map((step, index) => ({ ...step, done: index < 2 || step.done }))
                  : next === "active"
                    ? business.onboarding.map((step) => ({ ...step, done: true }))
                    : business.onboarding,
            }
          : business,
      ),
    );
    const name = businesses.find((business) => business.id === id)?.name;
    toast.success(`${name} ${statusToasts[next]}`);
  };

  const resetFilters = () => {
    setQuery("");
    setPlan("all");
    setCountry("all");
    setStatus("all");
  };

  return (
    <>
      <Tabs value={status} onValueChange={(value) => setStatus(value as BusinessStatus | "all")} className="mb-4">
        <UnderlineTabsList>
          {statusTabs.map((tab) => (
            <UnderlineTabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
              <span className="text-xs font-normal text-muted-foreground tabular">
                {tab.value === "all" ? businesses.length : businesses.filter((b) => b.status === tab.value).length}
              </span>
            </UnderlineTabsTrigger>
          ))}
        </UnderlineTabsList>
      </Tabs>

      <Panel>
        <Toolbar>
          <SearchInput value={query} onChange={setQuery} placeholder="Search name, city or owner" />
          <div className="flex gap-2 sm:ml-auto">
            <FilterSelect
              label="Plan"
              value={plan}
              onChange={setPlan}
              options={[{ value: "all", label: "All plans" }, ...Object.entries(planLabels).map(([value, label]) => ({ value, label }))]}
            />
            <FilterSelect
              label="Country"
              value={country}
              onChange={setCountry}
              options={[{ value: "all", label: "All countries" }, ...countries.map((value) => ({ value, label: value }))]}
            />
            <ExportButton
              filename="loop-businesses.csv"
              getRows={() =>
                filtered.map((business) => ({
                  id: business.id,
                  name: business.name,
                  status: businessStatusMeta[business.status].label,
                  plan: planLabels[business.plan],
                  city: business.city,
                  country: business.country,
                  customers: business.customers,
                  mrr_eur: business.mrr,
                  joined: business.joinedAt,
                }))
              }
            />
          </div>
        </Toolbar>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No businesses match your filters"
            description="Try a different search term or clear the filters."
            action={<Button variant="outline" onClick={resetFilters}>Clear filters</Button>}
          />
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Business</TableHead>
                  <TableHead className="hidden md:table-cell">Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden lg:table-cell">Onboarding</TableHead>
                  <TableHead className="hidden sm:table-cell">Plan</TableHead>
                  <TableHead className="hidden text-right md:table-cell">Customers</TableHead>
                  <TableHead className="hidden text-right lg:table-cell">MRR</TableHead>
                  <TableHead className="hidden text-right xl:table-cell">Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pageItems.map((business) => (
                  <TableRow key={business.id} className="cursor-pointer" onClick={() => setSelectedId(business.id)}>
                    <TableCell>
                      <button
                        type="button"
                        className="flex items-center gap-3 rounded-sm text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                        onClick={(event) => {
                          event.stopPropagation();
                          setSelectedId(business.id);
                        }}
                      >
                        <PersonAvatar name={business.name} square />
                        <span className="min-w-0">
                          <span className="block font-medium">{business.name}</span>
                          <span className="block text-xs text-muted-foreground">{business.category}</span>
                        </span>
                      </button>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">
                      {business.city}, <span className="font-mono text-xs">{business.countryCode}</span>
                    </TableCell>
                    <TableCell>
                      <StatusBadge tone={businessStatusMeta[business.status].tone}>
                        {businessStatusMeta[business.status].label}
                      </StatusBadge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <OnboardingMeter steps={business.onboarding} />
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Tag>{planLabels[business.plan]}</Tag>
                    </TableCell>
                    <TableCell className="hidden text-right tabular md:table-cell">{formatNumber(business.customers)}</TableCell>
                    <TableCell className="hidden text-right tabular lg:table-cell">{formatCurrency(business.mrr)}</TableCell>
                    <TableCell className="hidden text-right text-muted-foreground xl:table-cell">{formatDate(business.joinedAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Pagination {...pagination} onPageChange={pagination.setPage} noun="businesses" />
          </>
        )}
      </Panel>

      <BusinessSheet
        business={selected}
        onOpenChange={(open) => !open && setSelectedId(null)}
        onStatusChange={updateStatus}
      />
    </>
  );
}
