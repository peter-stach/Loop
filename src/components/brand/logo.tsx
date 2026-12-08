import Link from "next/link";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-6 text-brand", className)}
    >
      <rect width="24" height="24" rx="6" fill="currentColor" />
      <path
        d="M16.95 9.2a5.5 5.5 0 1 0 0 5.6"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="17.1" cy="12" r="1.35" fill="white" />
    </svg>
  );
}

export function Logo({
  href = "/",
  className,
  suffix,
}: {
  href?: string;
  className?: string;
  suffix?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
      aria-label="LOOP home"
    >
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-[0.14em] text-foreground">LOOP</span>
      {suffix ? (
        <span className="rounded-sm border px-1.5 py-px text-[11px] font-medium tracking-normal text-muted-foreground">
          {suffix}
        </span>
      ) : null}
    </Link>
  );
}
