import { cn } from "@/lib/utils";

export function KeyValueList({
  items,
  className,
}: {
  items: { label: string; value: React.ReactNode }[];
  className?: string;
}) {
  return (
    <dl className={cn("divide-y text-[13px]", className)}>
      {items.map((item) => (
        <div key={item.label} className="flex items-center justify-between gap-4 py-2.5">
          <dt className="text-muted-foreground">{item.label}</dt>
          <dd className="min-w-0 truncate text-right font-medium text-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
