"use client";

import { useState } from "react";
import { Users } from "lucide-react";

import { ExportButton } from "@/components/shared/export-button";
import { Pagination } from "@/components/shared/pagination";
import { Panel } from "@/components/shared/panel";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { EmptyState } from "@/components/shared/states";
import { StatusBadge, Tag } from "@/components/shared/status-badge";
import { FilterSelect, SearchInput, Toolbar } from "@/components/shared/toolbar";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { usePagination } from "@/hooks/use-pagination";
import { formatNumber, formatRelative } from "@/lib/format";
import { levelLabels } from "@/lib/labels";
import type { PlatformCustomer } from "@/lib/types";
import { matchesQuery } from "@/lib/utils";

export function CustomersView({ customers }: { customers: PlatformCustomer[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = customers.filter(
    (customer) =>
      (level === "all" || customer.level === level) &&
      (status === "all" || customer.status === status) &&
      matchesQuery(query, customer.name, customer.email, customer.city),
  );
  const { pageItems, ...pagination } = usePagination(filtered, 10);

  return (
    <Panel>
      <Toolbar>
        <SearchInput value={query} onChange={setQuery} placeholder="Search name, email or city" />
        <div className="flex gap-2 sm:ml-auto">
          <FilterSelect
            label="Level"
            value={level}
            onChange={setLevel}
            options={[{ value: "all", label: "All levels" }, ...Object.entries(levelLabels).map(([value, label]) => ({ value, label }))]}
          />
          <FilterSelect
            label="Status"
            value={status}
            onChange={setStatus}
            options={[
              { value: "all", label: "All statuses" },
              { value: "active", label: "Active" },
              { value: "inactive", label: "Inactive" },
            ]}
          />
          <ExportButton
            filename="loop-customers.csv"
            getRows={() =>
              filtered.map((customer) => ({
                id: customer.id,
                name: customer.name,
                email: customer.email,
                city: customer.city,
                memberships: customer.memberships,
                points: customer.totalPoints,
                level: levelLabels[customer.level],
                status: customer.status,
              }))
            }
          />
        </div>
      </Toolbar>
      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No customers found"
          description="No customer matches the current search and filters."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setLevel("all");
                setStatus("all");
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : (
        <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">City</TableHead>
                <TableHead className="hidden text-right sm:table-cell">Memberships</TableHead>
                <TableHead className="text-right">Points</TableHead>
                <TableHead className="hidden md:table-cell">Level</TableHead>
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead className="hidden text-right lg:table-cell">Last active</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageItems.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <PersonAvatar name={customer.name} />
                      <div className="min-w-0">
                        <p className="font-medium">{customer.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{customer.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {customer.city}, <span className="font-mono text-xs">{customer.countryCode}</span>
                  </TableCell>
                  <TableCell className="hidden text-right tabular sm:table-cell">{customer.memberships}</TableCell>
                  <TableCell className="text-right font-medium tabular">{formatNumber(customer.totalPoints)}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Tag>{levelLabels[customer.level]}</Tag>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <StatusBadge tone={customer.status === "active" ? "success" : "neutral"}>
                      {customer.status === "active" ? "Active" : "Inactive"}
                    </StatusBadge>
                  </TableCell>
                  <TableCell className="hidden text-right text-muted-foreground lg:table-cell">
                    {formatRelative(customer.lastActiveAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination {...pagination} onPageChange={pagination.setPage} noun="customers" />
        </>
      )}
    </Panel>
  );
}
