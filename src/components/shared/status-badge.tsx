import { cn } from "@/lib/utils";

export type Tone = "neutral" | "brand" | "success" | "warning" | "info" | "danger";

const toneStyles: Record<Tone, { badge: string; dot: string }> = {
  neutral: { badge: "bg-muted text-muted-foreground", dot: "bg-muted-foreground/60" },
  brand: { badge: "bg-brand-soft text-brand-strong", dot: "bg-brand" },
  success: { badge: "bg-success-soft text-success", dot: "bg-success" },
  warning: { badge: "bg-warning-soft text-[color-mix(in_oklch,var(--warning),black_25%)]", dot: "bg-warning" },
  info: { badge: "bg-info-soft text-info", dot: "bg-info" },
  danger: { badge: "bg-destructive-soft text-destructive", dot: "bg-destructive" },
};

export function StatusBadge({
  tone = "neutral",
  children,
  dot = true,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}) {
  const styles = toneStyles[tone];
  return (
    <span
      className={cn(
        "inline-flex h-5 shrink-0 items-center gap-1.5 rounded-full px-2 text-xs font-medium whitespace-nowrap",
        styles.badge,
        className,
      )}
    >
      {dot ? <span className={cn("size-1.5 rounded-full", styles.dot)} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

/** Plain outlined label for non-status metadata such as plan names or tiers. */
export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 shrink-0 items-center rounded-md border bg-background px-1.5 text-xs font-medium whitespace-nowrap text-foreground/80",
        className,
      )}
    >
      {children}
    </span>
  );
}
