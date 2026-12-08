import { TransactionsView } from "@/components/business/transactions-view";
import { getMembers, getPointsSettings, getTransactions } from "@/lib/api/business";

export const metadata = { title: "Transactions" };

export default async function TransactionsPage() {
  const [{ transactions, locations }, { members }, { settings }] = await Promise.all([
    getTransactions(),
    getMembers(),
    getPointsSettings(),
  ]);
  return (
    <TransactionsView
      initialTransactions={transactions}
      locations={locations}
      members={members.map(({ id, name }) => ({ id, name }))}
      pointsPerEuro={settings.pointsPerEuro}
    />
  );
}
