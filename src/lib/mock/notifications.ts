export interface AppNotification {
  id: string;
  title: string;
  body: string;
  at: string;
  href?: string;
  read: boolean;
}

export const notificationsByEnvironment: Record<"admin" | "business" | "customer", AppNotification[]> = {
  admin: [
    { id: "n_a1", title: "4 businesses awaiting approval", body: "Löyly Sauna Club submitted documents this morning.", at: "2026-12-03T08:05:00+01:00", href: "/admin/approvals", read: false },
    { id: "n_a2", title: "Payment failed", body: "QuickWash Car Care — card declined after 3 retries.", at: "2026-12-02T09:00:00+01:00", href: "/admin/subscriptions", read: false },
    { id: "n_a3", title: "API latency resolved", body: "eu-central p95 back below 120 ms.", at: "2026-11-30T21:20:00+01:00", href: "/admin/activity", read: true },
  ],
  business: [
    { id: "n_b1", title: "Workshop stock running low", body: "Only 8 barista workshop slots left.", at: "2026-12-03T07:30:00+01:00", href: "/business/rewards", read: false },
    { id: "n_b2", title: "November report is ready", body: "Repeat visits up 4.1% vs. October.", at: "2026-12-01T08:00:00+01:00", href: "/business", read: false },
    { id: "n_b3", title: "Invoice paid", body: "LOOP-2026-04812 · €49.00", at: "2026-11-14T08:00:00+01:00", href: "/business/subscription", read: true },
  ],
  customer: [
    { id: "n_c1", title: "You’re close to Platinum", body: "Earn 1,160 XP more to unlock Platinum perks.", at: "2026-12-03T08:45:00+01:00", href: "/customer", read: false },
    { id: "n_c2", title: "Reward ready", body: "Your protein shake code KIN-8Z2M is ready to use.", at: "2026-12-01T18:05:00+01:00", href: "/customer/rewards", read: true },
  ],
};
