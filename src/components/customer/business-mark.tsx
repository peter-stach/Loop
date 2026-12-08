import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

export function BusinessMark({ name, color, className }: { name: string; color: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-semibold text-white", className)}
      style={{ backgroundColor: color }}
    >
      {initials(name)}
    </span>
  );
}
