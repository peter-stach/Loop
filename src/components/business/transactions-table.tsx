import Link from "next/link";

import { PointsValue } from "@/components/business/transaction-row";
import { StatusBadge } from "@/components/shared/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency, formatDateTime } from "@/lib/format";
import { transactionTypeMeta } from "@/lib/labels";
import type { Location, Transaction } from "@/lib/types";

export function TransactionsTable({
  transactions,
  locations,
  showMember = true,
}: {
  transactions: Transaction[];
  locations: Location[];
  showMember?: boolean;
}) {
  const locationName = (id: string) => locations.find((item) => item.id === id)?.name ?? "—";
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          {showMember ? <TableHead>Customer</TableHead> : null}
          <TableHead>Type</TableHead>
          <TableHead className="hidden md:table-cell">Description</TableHead>
          <TableHead className="hidden lg:table-cell">Location</TableHead>
          <TableHead className="hidden text-right sm:table-cell">Amount</TableHead>
          <TableHead className="text-right">Points</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((transaction) => (
          <TableRow key={transaction.id}>
            <TableCell>
              <span className="block tabular">{formatDateTime(transaction.at)}</span>
              <span className="block font-mono text-[11px] text-muted-foreground">{transaction.id}</span>
            </TableCell>
            {showMember ? (
              <TableCell>
                <Link href={`/business/customers/${transaction.memberId}`} className="font-medium hover:underline">
                  {transaction.memberName}
                </Link>
              </TableCell>
            ) : null}
            <TableCell>
              <StatusBadge tone={transactionTypeMeta[transaction.type].tone}>{transactionTypeMeta[transaction.type].label}</StatusBadge>
            </TableCell>
            <TableCell className="hidden max-w-64 truncate text-muted-foreground md:table-cell">{transaction.description}</TableCell>
            <TableCell className="hidden text-muted-foreground lg:table-cell">{locationName(transaction.locationId)}</TableCell>
            <TableCell className="hidden text-right tabular sm:table-cell">
              {transaction.amount === null ? <span className="text-muted-foreground">—</span> : formatCurrency(transaction.amount, { precise: true })}
            </TableCell>
            <TableCell className="text-right">
              <PointsValue points={transaction.points} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
