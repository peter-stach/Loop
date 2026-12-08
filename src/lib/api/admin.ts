import { plans } from "@/lib/mock/plans";
import {
  buildSubscriptions,
  dailyTransactions,
  mrrSeries,
  platformBusinesses,
  platformCustomers,
  platformEvents,
  platformTotals,
  signupSeries,
} from "@/lib/mock/platform";

export async function getPlatformOverview() {
  return {
    totals: platformTotals,
    mrr: mrrSeries,
    signups: signupSeries,
    businesses: platformBusinesses,
    events: platformEvents.slice(0, 6),
  };
}

export async function getPlatformBusinesses() {
  return platformBusinesses;
}

export async function getPlatformCustomers() {
  return platformCustomers;
}

export async function getSubscriptions() {
  return { subscriptions: buildSubscriptions(platformBusinesses), plans };
}

export async function getPlatformActivity() {
  return { events: platformEvents, totals: platformTotals, dailyTransactions };
}
