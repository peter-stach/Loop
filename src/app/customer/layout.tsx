import type { Metadata } from "next";

import { CustomerShell } from "@/components/customer/customer-shell";
import { CustomerStoreProvider } from "@/components/customer/customer-store";
import { getCustomerWallet } from "@/lib/api/customer";
import { getNotifications } from "@/lib/api/shell";

export const metadata: Metadata = {
  title: { default: "My LOOP", template: "%s · My LOOP" },
};

export default async function CustomerLayout({ children }: LayoutProps<"/customer">) {
  const [wallet, notifications] = await Promise.all([getCustomerWallet(), getNotifications("customer")]);
  return (
    <CustomerStoreProvider initial={wallet}>
      <CustomerShell notifications={notifications}>{children}</CustomerShell>
    </CustomerStoreProvider>
  );
}
