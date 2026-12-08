import type { Metadata } from "next";

import { AppShell } from "@/components/shell/app-shell";
import { getPlatformBusinesses } from "@/lib/api/admin";
import { getNotifications } from "@/lib/api/shell";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · LOOP Admin" },
};

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const [notifications, businesses] = await Promise.all([getNotifications("admin"), getPlatformBusinesses()]);
  const pending = businesses.filter((business) => business.status === "pending").length;

  return (
    <AppShell
      environment="admin"
      workspace={{ name: "LOOP Platform", meta: "eu-central-1 · Production" }}
      user={{ name: "Marek Šimko", email: "marek@loop.eu" }}
      notifications={notifications}
      badges={pending ? { "/admin/approvals": String(pending) } : undefined}
    >
      {children}
    </AppShell>
  );
}
