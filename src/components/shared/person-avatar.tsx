import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

const tones = [
  "bg-[oklch(0.94_0.02_40)] text-[oklch(0.42_0.1_40)]",
  "bg-[oklch(0.94_0.015_250)] text-[oklch(0.42_0.08_250)]",
  "bg-[oklch(0.94_0.02_160)] text-[oklch(0.4_0.07_160)]",
  "bg-[oklch(0.94_0.015_300)] text-[oklch(0.42_0.08_300)]",
  "bg-[oklch(0.94_0.02_85)] text-[oklch(0.45_0.08_70)]",
  "bg-muted text-foreground/70",
];

function toneFor(name: string) {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return tones[hash % tones.length];
}

export function PersonAvatar({
  name,
  size = "md",
  square = false,
  className,
}: {
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  square?: boolean;
  className?: string;
}) {
  const sizes = {
    sm: "size-6 text-[10px]",
    md: "size-8 text-xs",
    lg: "size-10 text-sm",
    xl: "size-14 text-lg",
  } as const;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-medium select-none",
        square ? "rounded-md" : "rounded-full",
        sizes[size],
        toneFor(name),
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
