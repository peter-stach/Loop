import { BusinessMark } from "@/components/customer/business-mark";
import { dayKey, formatDate, formatPoints, formatTime, REFERENCE_NOW } from "@/lib/format";
import { transactionTypeMeta } from "@/lib/labels";
import type { CustomerActivity } from "@/lib/types";
import { cn } from "@/lib/utils";

function dayLabel(iso: string) {
  const key = dayKey(iso);
  const today = dayKey(REFERENCE_NOW.toISOString());
  const yesterday = dayKey(new Date(REFERENCE_NOW.getTime() - 86_400_000).toISOString());
  if (key === today) return "Today";
  if (key === yesterday) return "Yesterday";
  return formatDate(iso, "long");
}

export function ActivityItem({ item, color }: { item: CustomerActivity; color: string }) {
  return (
    <li className="flex items-center gap-3 px-4 py-3 sm:px-5">
      <BusinessMark name={item.businessName} color={color} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-medium">{item.description}</p>
        <p className="truncate text-xs text-muted-foreground">
          {item.businessName} · {transactionTypeMeta[item.type].label} · {formatTime(item.at)}
        </p>
      </div>
      <span className={cn("text-[13px] font-semibold tabular", item.points >= 0 ? "text-success" : "text-foreground/70")}>
        {formatPoints(item.points, { signed: true })}
      </span>
    </li>
  );
}

export function GroupedActivity({ items, colorFor }: { items: CustomerActivity[]; colorFor: (businessId: string) => string }) {
  const groups = items.reduce<{ key: string; label: string; items: CustomerActivity[] }[]>((acc, item) => {
    const key = dayKey(item.at);
    const group = acc.find((entry) => entry.key === key);
    if (group) group.items.push(item);
    else acc.push({ key, label: dayLabel(item.at), items: [item] });
    return acc;
  }, []);

  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <section key={group.key}>
          <h3 className="mb-2 px-1 text-xs font-medium text-muted-foreground">{group.label}</h3>
          <ul className="divide-y rounded-xl border bg-card">
            {group.items.map((item) => (
              <ActivityItem key={item.id} item={item} color={colorFor(item.businessId)} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
