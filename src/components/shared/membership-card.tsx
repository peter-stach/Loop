import { PseudoQr } from "@/components/shared/pseudo-qr";
import { formatNumber, initials } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface MembershipCardData {
  businessName: string;
  programName?: string;
  memberName: string;
  tier: string;
  points: number;
  cardNumber: string;
  color: string;
}

/** Wallet-style pass. Proportions follow a standard payment card (1.586:1). */
export function MembershipCard({
  data,
  className,
  showCode = true,
}: {
  data: MembershipCardData;
  className?: string;
  showCode?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative isolate flex aspect-[1.586] w-full flex-col overflow-hidden rounded-2xl p-5 text-white shadow-[0_1px_2px_rgb(0_0_0/0.12),0_12px_32px_-12px_rgb(0_0_0/0.35)] transition-colors duration-500",
        className,
      )}
      style={{ backgroundColor: data.color }}
    >
      <svg
        className="pointer-events-none absolute -right-16 -bottom-24 -z-10 size-72 text-white/[0.07]"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        {[96, 78, 60, 42].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} stroke="currentColor" strokeWidth="10" />
        ))}
      </svg>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-xs font-semibold">
            {initials(data.businessName)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm leading-tight font-semibold">{data.businessName}</p>
            {data.programName ? <p className="truncate text-[11px] text-white/65">{data.programName}</p> : null}
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-medium tracking-[0.12em] text-white/60 uppercase">Points</p>
          <p className="text-xl leading-tight font-semibold tabular">{formatNumber(data.points)}</p>
        </div>
      </div>
      <div className="mt-auto flex items-end justify-between gap-3">
        <div className="grid grid-cols-2 gap-x-6 gap-y-0.5">
          <p className="text-[10px] font-medium tracking-[0.12em] text-white/60 uppercase">Member</p>
          <p className="text-[10px] font-medium tracking-[0.12em] text-white/60 uppercase">Tier</p>
          <p className="truncate text-[13px] font-medium">{data.memberName}</p>
          <p className="text-[13px] font-medium">{data.tier}</p>
          <p className="col-span-2 mt-2 font-mono text-[11px] tracking-wider text-white/55">{data.cardNumber}</p>
        </div>
        {showCode ? (
          <div className="rounded-md bg-white p-1.5 text-neutral-900">
            <PseudoQr value={data.cardNumber} className="size-12" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
