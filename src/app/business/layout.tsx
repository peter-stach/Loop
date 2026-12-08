import type { Metadata } from "next";

import { AppShell } from "@/components/shell/app-shell";
import { getBusinessAccount, getLocations } from "@/lib/api/business";
import { getNotifications } from "@/lib/api/shell";
import { planLabels } from "@/lib/labels";

export const metadata: Metadata = {
  title: { default: "Business", template: "%s · LOOP Business" },
};

export default async function BusinessLayout({ children }: LayoutProps<"/business">) {
  const [account, locations, notifications] = await Promise.all([
    getBusinessAccount(),
    getLocations(),
    getNotifications("business"),
  ]);

  return (
    <AppShell
      environment="business"
      workspace={{ name: account.name, meta: `${planLabels[account.plan]} · ${locations.length} locations` }}
      user={{ name: account.owner.name, email: account.owner.email }}
      notifications={notifications}
    >
      {children}
    </AppShell>
  );
}
