"use client";

import { useState } from "react";
import { CreditCard, MoreHorizontal, RefreshCw, XCircle } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Pagination } from "@/components/shared/pagination";
import { Panel } from "@/components/shared/panel";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { EmptyState } from "@/components/shared/states";
import { StatusBadge, Tag } from "@/components/shared/status-badge";
import { FilterSelect, SearchInput, Toolbar } from "@/components/shared/toolbar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { usePagination } from "@/hooks/use-pagination";
import { formatCurrency, formatDate } from "@/lib/format";
import { planLabels, subscriptionStatusMeta } from "@/lib/labels";
import type { Subscription, SubscriptionStatus } from "@/lib/types";
import { matchesQuery } from "@/lib/utils";

export function SubscriptionsView({ initialSubscriptions }: { initialSubscriptions: Subscription[] }) {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState("all");
  const [status, setStatus] = useState("all");
  const [cancelTarget, setCancelTarget] = useState<Subscription | null>(null);

  const filtered = subscriptions.filter(
    (subscription) =>
      (plan === "all" || subscription.plan === plan) &&
      (status === "all" || subscription.status === status) &&
      matchesQuery(query, subscription.businessName, subscription.id),
  );
  const { pageItems, ...pagination } = usePagination(filtered, 10);

  const setSubscriptionStatus = (id: string, next: SubscriptionStatus) =>
    setSubscriptions((current) => current.map((item) => (item.id === id ? { ...item, status: next } : item)));

  return (
    <Panel>
      <Toolbar>
        <SearchInput value={query} onChange={setQuery} placeholder="Search business or subscription ID" />
        <div className="flex gap-2 sm:ml-auto">
          <FilterSelect
            label="Plan"
            value={plan}
            onChange={setPlan}
            options={[{ value: "all", label: "All plans" }, ...Object.entries(planLabels).map(([value, label]) => ({ value, label }))]}
          />
          <FilterSelect
            label="Status"
            value={status}
            onChange={setStatus}
            options={[
              { value: "all", label: "All statuses" },
              ...Object.entries(subscriptionStatusMeta).map(([value, meta]) => ({ value, label: meta.label })),
            ]}
          />
        </div>
      </Toolbar>
      {filtered.length === 0 ? (
        <EmptyState icon={CreditCard} title="No subscriptions found" description="Adjust the filters to see more results." />
      ) : (
        <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Business</TableHead>
                <TableHead className="hidden sm:table-cell">Plan</TableHead>
                <TableHead className="hidden md:table-cell">Billing</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden lg:table-cell">Renews</TableHead>
                <TableHead className="w-10">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageItems.map((subscription) => (
                <TableRow key={subscription.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <PersonAvatar name={subscription.businessName} square />
                      <div>
                        <p className="font-medium">{subscription.businessName}</p>
                        <p className="font-mono text-[11px] text-muted-foreground">{subscription.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Tag>{planLabels[subscription.plan]}</Tag>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground capitalize md:table-cell">{subscription.cycle}</TableCell>
                  <TableCell className="text-right tabular">
                    {formatCurrency(subscription.amount)}
                    <span className="text-muted-foreground">/{subscription.cycle === "yearly" ? "yr" : "mo"}</span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge tone={subscriptionStatusMeta[subscription.status].tone}>
                      {subscriptionStatusMeta[subscription.status].label}
                    </StatusBadge>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">
                    {subscription.status === "canceled" ? "—" : formatDate(subscription.renewsAt)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${subscription.businessName}`}>
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem
                          disabled={subscription.status !== "past_due"}
                          onSelect={() => {
                            setSubscriptionStatus(subscription.id, "active");
                            toast.success("Payment collected", { description: `${subscription.businessName} is active again.` });
                          }}
                        >
                          <RefreshCw />
                          Retry payment
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          disabled={subscription.status === "canceled"}
                          onSelect={() => setCancelTarget(subscription)}
                        >
                          <XCircle />
                          Cancel subscription
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination {...pagination} onPageChange={pagination.setPage} noun="subscriptions" />
        </>
      )}
      <ConfirmDialog
        open={cancelTarget !== null}
        onOpenChange={(open) => !open && setCancelTarget(null)}
        title={`Cancel ${cancelTarget?.businessName ?? "subscription"}?`}
        description="The business keeps access until the end of the current billing period. Customer points remain intact."
        confirmLabel="Cancel subscription"
        destructive
        onConfirm={() => {
          if (!cancelTarget) return;
          setSubscriptionStatus(cancelTarget.id, "canceled");
          toast(`${cancelTarget.businessName} subscription canceled`);
        }}
      />
    </Panel>
  );
}
