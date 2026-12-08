import { RewardsView } from "@/components/business/rewards-view";
import { getRewards } from "@/lib/api/business";

export const metadata = { title: "Rewards" };

export default async function RewardsPage() {
  const { rewards, tiers } = await getRewards();
  return <RewardsView initialRewards={rewards} tiers={tiers} />;
}
