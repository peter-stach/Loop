import { PersonAvatar } from "@/components/shared/person-avatar";
import { formatPoints, formatRelative } from "@/lib/format";
import { transactionTypeMeta } from "@/lib/labels";
import type { Transaction } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PointsValue({ points, className }: { points: number; className?: string }) {
  return (
    <span className={cn("font-medium tabular", points >= 0 ? "text-success" : "text-foreground/70", className)}>
      {formatPoints(points, { signed: true })}
    </span>
  );
}

export function TransactionListItem({ transaction, locationName }: { transaction: Transaction; locationName?: string }) {
  return (
    <li className="flex items-center gap-3 px-5 py-3">
      <PersonAvatar name={transaction.memberName} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-medium">{transaction.memberName}</p>
        <p className="truncate text-xs text-muted-foreground">
          {transactionTypeMeta[transaction.type].label} · {transaction.description}
          {locationName ? ` · ${locationName}` : ""}
        </p>
      </div>
      <div className="text-right">
        <PointsValue points={transaction.points} className="text-[13px]" />
        <p className="text-xs text-muted-foreground">{formatRelative(transaction.at)}</p>
      </div>
    </li>
  );
}
