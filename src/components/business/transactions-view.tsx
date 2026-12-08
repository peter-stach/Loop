"use client";

import { useState } from "react";
import { ReceiptText } from "lucide-react";

import { RecordPurchaseDialog } from "@/components/business/record-purchase-dialog";
import { TransactionsTable } from "@/components/business/transactions-table";
import { ExportButton } from "@/components/shared/export-button";
import { PageHeader } from "@/components/shared/page-header";
import { Pagination } from "@/components/shared/pagination";
import { Panel } from "@/components/shared/panel";
import { EmptyState } from "@/components/shared/states";
import { FilterSelect, SearchInput, Toolbar } from "@/components/shared/toolbar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePagination } from "@/hooks/use-pagination";
import { formatCurrency, formatNumber, REFERENCE_NOW } from "@/lib/format";
import { transactionTypeMeta } from "@/lib/labels";
import type { Location, Member, Transaction } from "@/lib/types";
import { matchesQuery } from "@/lib/utils";

type Range = "1" | "7" | "30" | "all";

export function TransactionsView({
  initialTransactions,
  locations,
  members,
  pointsPerEuro,
}: {
  initialTransactions: Transaction[];
  locations: Location[];
  members: Pick<Member, "id" | "name">[];
  pointsPerEuro: number;
}) {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [range, setRange] = useState<Range>("30");
  const [type, setType] = useState("all");
  const [location, setLocation] = useState("all");
  const [query, setQuery] = useState("");

  const cutoff = range === "all" ? 0 : REFERENCE_NOW.getTime() - Number(range) * 86_400_000;
  const filtered = transactions.filter(
    (transaction) =>
      new Date(transaction.at).getTime() >= cutoff &&
      (type === "all" || transaction.type === type) &&
      (location === "all" || transaction.locationId === location) &&
      matchesQuery(query, transaction.memberName, transaction.id, transaction.description),
  );
  const { pageItems, ...pagination } = usePagination(filtered, 12);

  const issued = filtered.filter((tx) => tx.points > 0).reduce((sum, tx) => sum + tx.points, 0);
  const spent = filtered.filter((tx) => tx.points < 0).reduce((sum, tx) => sum - tx.points, 0);
  const revenue = filtered.reduce((sum, tx) => sum + (tx.amount ?? 0), 0);

  const clear = () => {
    setRange("all");
    setType("all");
    setLocation("all");
    setQuery("");
  };

  return (
    <>
      <PageHeader
        title="Transactions"
        description="Every point earned, redeemed or adjusted across your locations."
        actions={
          <>
            <ExportButton
              filename="morgenrot-transactions.csv"
              getRows={() =>
                filtered.map((tx) => ({
                  id: tx.id,
                  date: tx.at,
                  customer: tx.memberName,
                  type: transactionTypeMeta[tx.type].label,
                  description: tx.description,
                  location: locations.find((item) => item.id === tx.locationId)?.name ?? "",
                  amount_eur: tx.amount,
                  points: tx.points,
                }))
              }
            />
            <RecordPurchaseDialog
              members={members}
              locations={locations}
              pointsPerEuro={pointsPerEuro}
              onRecorded={(transaction) => setTransactions((current) => [transaction, ...current])}
            />
          </>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={range} onValueChange={(value) => setRange(value as Range)}>
          <TabsList aria-label="Date range">
            <TabsTrigger value="1">Today</TabsTrigger>
            <TabsTrigger value="7">7 days</TabsTrigger>
            <TabsTrigger value="30">30 days</TabsTrigger>
            <TabsTrigger value="all">All time</TabsTrigger>
          </TabsList>
        </Tabs>
        <dl className="flex gap-6 text-[13px]">
          <div className="flex gap-1.5">
            <dt className="text-muted-foreground">Issued</dt>
            <dd className="font-medium tabular text-success">+{formatNumber(issued)}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="text-muted-foreground">Redeemed</dt>
            <dd className="font-medium tabular">−{formatNumber(spent)}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="text-muted-foreground">Revenue</dt>
            <dd className="font-medium tabular">{formatCurrency(revenue)}</dd>
          </div>
        </dl>
      </div>

      <Panel>
        <Toolbar>
          <SearchInput value={query} onChange={setQuery} placeholder="Search customer, ID or item" />
          <div className="flex gap-2 sm:ml-auto">
            <FilterSelect
              label="Type"
              value={type}
              onChange={setType}
              options={[{ value: "all", label: "All types" }, ...Object.entries(transactionTypeMeta).map(([value, meta]) => ({ value, label: meta.label }))]}
            />
            <FilterSelect
              label="Location"
              value={location}
              onChange={setLocation}
              options={[{ value: "all", label: "All locations" }, ...locations.map((item) => ({ value: item.id, label: item.name }))]}
            />
          </div>
        </Toolbar>
        {filtered.length === 0 ? (
          <EmptyState
            icon={ReceiptText}
            title="No transactions in this view"
            description="Widen the date range or clear the filters."
            action={<Button variant="outline" onClick={clear}>Show all transactions</Button>}
          />
        ) : (
          <>
            <TransactionsTable transactions={pageItems} locations={locations} />
            <Pagination {...pagination} onPageChange={pagination.setPage} noun="transactions" />
          </>
        )}
      </Panel>
    </>
  );
}
