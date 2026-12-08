import { MembershipCard } from "@/components/shared/membership-card";

const bars = [38, 44, 41, 52, 49, 61, 58, 55, 63, 60, 72, 69, 66, 78, 74, 81, 77, 86];

/** Static product shot composed from real LOOP UI elements. */
export function HeroPreview() {
  return (
    <div className="relative mx-auto max-w-5xl" aria-hidden="true">
      <div className="overflow-hidden rounded-xl border bg-background shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_48px_-24px_rgb(0_0_0/0.18)]">
        <div className="flex h-10 items-center gap-2 border-b bg-surface px-4">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="mx-auto rounded-md border bg-background px-3 py-0.5 font-mono text-[11px] text-muted-foreground">app.loop.eu/business</span>
        </div>
        <div className="grid grid-cols-[180px_1fr] max-md:grid-cols-1">
          <div className="space-y-1.5 border-r bg-sidebar p-4 max-md:hidden">
            {["Overview", "Program & tiers", "Points & XP", "Rewards", "Customers", "Transactions", "Locations"].map((item, i) => (
              <div key={item} className={i === 0 ? "rounded-md bg-sidebar-accent px-2.5 py-1.5 text-xs font-medium" : "px-2.5 py-1.5 text-xs text-muted-foreground"}>
                {item}
              </div>
            ))}
          </div>
          <div className="p-5 sm:p-7">
            <p className="text-lg font-semibold tracking-tight">Good morning, Jana</p>
            <p className="text-xs text-muted-foreground">Morgenrot Friends · last 30 days</p>
            <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-4">
              {[
                ["Active members", "2,847", "+4.1%"],
                ["Points issued", "184K", "+8.6%"],
                ["Rewards redeemed", "612", "+12.3%"],
                ["Repeat visit rate", "38.4%", "−1.2%"],
              ].map(([label, value, change]) => (
                <div key={label} className="bg-card px-4 py-3">
                  <p className="text-[11px] text-muted-foreground">{label}</p>
                  <p className="mt-1 text-base font-semibold tabular">
                    {value} <span className={change.startsWith("−") ? "text-[11px] font-medium text-destructive" : "text-[11px] font-medium text-success"}>{change}</span>
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-lg border p-4">
              <p className="text-xs font-medium">Member visits</p>
              <div className="mt-4 flex h-32 items-end gap-1.5">
                {bars.map((height, i) => (
                  <div key={i} className="flex-1 rounded-t-[3px] bg-chart-1/90" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -right-4 -bottom-10 hidden w-72 rotate-[-4deg] sm:block lg:-right-12 lg:w-80">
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
    </div>
  );
}
