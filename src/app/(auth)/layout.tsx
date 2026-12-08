import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { MembershipCard } from "@/components/shared/membership-card";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo />
          <Link href="/" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
            Back to website
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-md animate-fade-in">{children}</div>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 LOOP Technologies GmbH</p>
      </div>
      <aside className="relative hidden flex-col justify-between overflow-hidden border-l bg-surface p-12 lg:flex">
        <div className="max-w-md">
          <p className="text-[13px] font-medium text-brand-strong">Customer story</p>
          <blockquote className="mt-4 text-2xl leading-snug font-medium tracking-tight text-balance">
            “Within three months, a third of our guests were coming back weekly. LOOP paid for itself in the first
            fortnight.”
          </blockquote>
          <p className="mt-5 text-[13px] text-muted-foreground">Jana Leitner · Owner, Kaffee Morgenrot, Vienna</p>
        </div>
        <div className="mx-auto w-full max-w-sm rotate-[-3deg]" aria-hidden="true">
          <MembershipCard
            data={{
              businessName: "Kaffee Morgenrot",
              programName: "Morgenrot Friends",
              memberName: "Lena Horváth",
              tier: "Gold",
              points: 1240,
              cardNumber: "4821 0093 7710",
              color: "#B4421E",
            }}
          />
        </div>
        <dl className="grid grid-cols-3 gap-6 border-t pt-6 text-[13px]">
          {[
            ["1,184", "businesses"],
            ["214k", "members"],
            ["99.98%", "uptime"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="text-lg font-semibold tabular">{value}</dd>
              <dd className="text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}
