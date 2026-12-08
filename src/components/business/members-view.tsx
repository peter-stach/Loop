"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Users } from "lucide-react";

import { TierBadge } from "@/components/business/tier-badge";
import { ExportButton } from "@/components/shared/export-button";
import { Pagination } from "@/components/shared/pagination";
import { Panel } from "@/components/shared/panel";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { EmptyState } from "@/components/shared/states";
import { FilterSelect, SearchInput, Toolbar } from "@/components/shared/toolbar";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { usePagination } from "@/hooks/use-pagination";
import { formatCurrency, formatNumber, formatRelative } from "@/lib/format";
import type { Location, Member, Tier } from "@/lib/types";
import { matchesQuery } from "@/lib/utils";

type SortKey = "recent" | "points" | "spend" | "name";

const sorters: Record<SortKey, (a: Member, b: Member) => number> = {
  recent: (a, b) => b.lastVisitAt.localeCompare(a.lastVisitAt),
  points: (a, b) => b.points - a.points,
  spend: (a, b) => b.totalSpend - a.totalSpend,
  name: (a, b) => a.name.localeCompare(b.name),
};

export function MembersView({ members, tiers, locations }: { members: Member[]; tiers: Tier[]; locations: Location[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState("all");
  const [location, setLocation] = useState("all");
  const [sort, setSort] = useState<SortKey>("recent");

  const filtered = members
    .filter(
      (member) =>
        (tier === "all" || member.tierId === tier) &&
        (location === "all" || member.homeLocationId === location) &&
        matchesQuery(query, member.name, member.email, member.phone),
    )
    .sort(sorters[sort]);
  const { pageItems, ...pagination } = usePagination(filtered, 12);
  const locationName = (id: string) => locations.find((item) => item.id === id)?.name ?? "—";

  return (
    <Panel>
      <Toolbar className="flex-wrap">
        <SearchInput value={query} onChange={setQuery} placeholder="Search name, email or phone" />
        <div className="grid grid-cols-2 gap-2 sm:ml-auto sm:flex">
          <FilterSelect
            label="Tier"
            value={tier}
            onChange={setTier}
            options={[{ value: "all", label: "All tiers" }, ...tiers.map((item) => ({ value: item.id, label: item.name }))]}
          />
          <FilterSelect
            label="Location"
            value={location}
            onChange={setLocation}
            options={[{ value: "all", label: "All locations" }, ...locations.map((item) => ({ value: item.id, label: item.name }))]}
          />
          <FilterSelect
            label="Sort by"
            value={sort}
            onChange={(value) => setSort(value as SortKey)}
            options={[
              { value: "recent", label: "Last visit" },
              { value: "points", label: "Points balance" },
              { value: "spend", label: "Total spend" },
              { value: "name", label: "Name" },
            ]}
          />
          <ExportButton
            filename="morgenrot-customers.csv"
            getRows={() =>
              filtered.map((member) => ({
                id: member.id,
                name: member.name,
                email: member.email,
                tier: tiers.find((item) => item.id === member.tierId)?.name ?? "",
                points: member.points,
                visits: member.visits,
                total_spend_eur: member.totalSpend,
                home_location: locationName(member.homeLocationId),
              }))
            }
          />
        </div>
      </Toolbar>
      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No customers found"
          description="Nobody matches these filters yet."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setTier("all");
                setLocation("all");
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
                <TableHead className="hidden sm:table-cell">Tier</TableHead>
                <TableHead className="text-right">Points</TableHead>
                <TableHead className="hidden text-right md:table-cell">Visits</TableHead>
                <TableHead className="hidden text-right lg:table-cell">Total spend</TableHead>
                <TableHead className="hidden lg:table-cell">Home location</TableHead>
                <TableHead className="hidden text-right md:table-cell">Last visit</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageItems.map((member) => (
                <TableRow key={member.id} className="cursor-pointer" onClick={() => router.push(`/business/customers/${member.id}`)}>
                  <TableCell>
                    <Link
                      href={`/business/customers/${member.id}`}
                      className="flex items-center gap-3 rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <PersonAvatar name={member.name} />
                      <span className="min-w-0">
                        <span className="block font-medium">{member.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{member.email}</span>
                      </span>
                    </Link>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <TierBadge tiers={tiers} tierId={member.tierId} />
                  </TableCell>
                  <TableCell className="text-right font-medium tabular">{formatNumber(member.points)}</TableCell>
                  <TableCell className="hidden text-right tabular md:table-cell">{member.visits}</TableCell>
                  <TableCell className="hidden text-right tabular lg:table-cell">{formatCurrency(member.totalSpend)}</TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">{locationName(member.homeLocationId)}</TableCell>
                  <TableCell className="hidden text-right text-muted-foreground md:table-cell">{formatRelative(member.lastVisitAt)}</TableCell>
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
