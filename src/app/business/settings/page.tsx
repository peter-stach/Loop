import { SettingsView } from "@/components/business/settings-view";
import { getAccountSettings } from "@/lib/api/business";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const { account, team } = await getAccountSettings();
  return <SettingsView account={account} team={team} />;
}
