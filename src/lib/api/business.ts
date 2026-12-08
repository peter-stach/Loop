import {
  businessAccount,
  businessOverview,
  cardColors,
  invoices,
  locations,
  loyaltyProgram,
  members,
  pointsSettings,
  rewards,
  teamMembers,
  transactions,
} from "@/lib/mock/business";
import { plans } from "@/lib/mock/plans";

export async function getBusinessAccount() {
  return businessAccount;
}

export async function getBusinessOverview() {
  return {
    overview: businessOverview,
    rewards,
    tiers: loyaltyProgram.tiers,
    locations,
    recentTransactions: transactions.slice(0, 6),
  };
}

export async function getLoyaltyProgram() {
  return { program: loyaltyProgram, cardColors };
}

export async function getPointsSettings() {
  return { settings: pointsSettings, tiers: loyaltyProgram.tiers };
}

export async function getRewards() {
  return { rewards, tiers: loyaltyProgram.tiers };
}

export async function getMembers() {
  return { members, tiers: loyaltyProgram.tiers, locations };
}

export async function getMember(id: string) {
  const member = members.find((item) => item.id === id);
  if (!member) return null;
  return {
    member,
    tiers: loyaltyProgram.tiers,
    locations,
    transactions: transactions.filter((tx) => tx.memberId === id),
  };
}

export async function getMemberIds() {
  return members.map((member) => member.id);
}

export async function getTransactions() {
  return { transactions, locations };
}

export async function getLocations() {
  return locations;
}

export async function getSubscriptionDetails() {
  return {
    account: businessAccount,
    plans,
    invoices,
    usage: {
      members: businessOverview.metrics[0].value,
      locations: locations.length,
      staff: locations.reduce((sum, location) => sum + location.staff, 0),
    },
  };
}

export async function getAccountSettings() {
  return { account: businessAccount, team: teamMembers };
}
