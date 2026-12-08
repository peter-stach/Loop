import {
  customerActivity,
  customerProfile,
  customerRewards,
  discoverBusinesses,
  loopLevels,
  memberships,
  redemptions,
} from "@/lib/mock/customer";

export async function getCustomerWallet() {
  return {
    profile: customerProfile,
    levels: loopLevels,
    memberships,
    rewards: customerRewards,
    redemptions,
    activity: customerActivity,
    discover: discoverBusinesses,
  };
}
