/**
 * Domain types shared by mock data, the API layer and UI components.
 * These mirror the shape we expect from the future FastAPI backend.
 */

export type PlanId = "starter" | "professional" | "business";
export type BillingCycle = "monthly" | "yearly";

export interface Plan {
  id: PlanId;
  name: string;
  description: string;
  priceMonthly: number;
  priceYearly: number;
  limits: { members: number | null; locations: number | null; staff: number | null };
  features: string[];
  highlighted?: boolean;
}

export interface TimePoint {
  label: string;
  value: number;
  secondary?: number;
}

export interface Metric {
  label: string;
  value: number;
  format: "number" | "currency" | "percent" | "compact";
  change?: number;
  hint?: string;
}

/* ---------- Platform (LOOP Admin) ---------- */

export type BusinessStatus = "active" | "pending" | "onboarding" | "suspended" | "rejected";

export type OnboardingStepId =
  | "account"
  | "verification"
  | "program"
  | "location"
  | "first-transaction";

export interface OnboardingStep {
  id: OnboardingStepId;
  label: string;
  done: boolean;
}

export interface PlatformBusiness {
  id: string;
  name: string;
  legalName: string;
  category: string;
  city: string;
  country: string;
  countryCode: string;
  plan: PlanId;
  status: BusinessStatus;
  customers: number;
  locations: number;
  mrr: number;
  joinedAt: string;
  owner: { name: string; email: string };
  vatId: string;
  registrationNumber: string;
  onboarding: OnboardingStep[];
  submittedAt?: string;
}

export type LoopLevelId = "member" | "silver" | "gold" | "platinum";

export interface PlatformCustomer {
  id: string;
  name: string;
  email: string;
  city: string;
  countryCode: string;
  memberships: number;
  totalPoints: number;
  level: LoopLevelId;
  status: "active" | "inactive";
  joinedAt: string;
  lastActiveAt: string;
}

export type SubscriptionStatus = "active" | "trialing" | "past_due" | "canceled";

export interface Subscription {
  id: string;
  businessId: string;
  businessName: string;
  plan: PlanId;
  cycle: BillingCycle;
  amount: number;
  status: SubscriptionStatus;
  startedAt: string;
  renewsAt: string;
}

export type ActivityType = "signup" | "approval" | "subscription" | "redemption" | "system";

export interface PlatformEvent {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  actor: string;
  at: string;
}

/* ---------- Business portal ---------- */

export interface BusinessAccount {
  id: string;
  name: string;
  legalName: string;
  category: string;
  vatId: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  plan: PlanId;
  cycle: BillingCycle;
  renewsAt: string;
  owner: { name: string; firstName: string; email: string; role: string };
}

export interface Tier {
  id: string;
  name: string;
  minXp: number;
  multiplier: number;
  perks: string;
}

export interface LoyaltyProgram {
  name: string;
  description: string;
  cardColor: string;
  active: boolean;
  tiers: Tier[];
}

export interface PointsSettings {
  pointsPerEuro: number;
  xpPerVisit: number;
  xpPerEuro: number;
  welcomeBonus: number;
  birthdayBonus: number;
  referralBonus: number;
  expiryMonths: number;
  rounding: "down" | "nearest";
  minimumSpend: number;
}

export type RewardStatus = "active" | "draft" | "archived";
export type RewardCategory = "drink" | "food" | "discount" | "merch" | "experience";

export interface Reward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  category: RewardCategory;
  status: RewardStatus;
  redemptions: number;
  stock: number | null;
  minTier?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  manager: string;
  staff: number;
  members: number;
  monthlyVisits: number;
  status: "open" | "paused";
  openingHours: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthday: string;
  tierId: string;
  points: number;
  lifetimePoints: number;
  xp: number;
  visits: number;
  totalSpend: number;
  lastVisitAt: string;
  joinedAt: string;
  homeLocationId: string;
  marketingConsent: boolean;
}

export type TransactionType = "earn" | "redeem" | "bonus" | "adjustment" | "expiry";

export interface Transaction {
  id: string;
  at: string;
  memberId: string;
  memberName: string;
  type: TransactionType;
  locationId: string;
  amount: number | null;
  points: number;
  description: string;
}

export interface Invoice {
  id: string;
  number: string;
  issuedAt: string;
  amount: number;
  status: "paid" | "open";
}

export interface BusinessOverview {
  metrics: Metric[];
  visits: TimePoint[];
  tierDistribution: { tierId: string; count: number }[];
  topRewards: { rewardId: string; redemptions: number }[];
}

/* ---------- Customer portal ---------- */

export interface LoopLevel {
  id: LoopLevelId;
  name: string;
  minXp: number;
}

export interface CustomerProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  birthday: string;
  memberSince: string;
  xp: number;
  preferences: { email: boolean; push: boolean; offers: boolean; monthlySummary: boolean };
}

export interface Membership {
  id: string;
  businessId: string;
  businessName: string;
  category: string;
  city: string;
  cardColor: string;
  cardNumber: string;
  tier: string;
  points: number;
  joinedAt: string;
}

export interface CustomerReward {
  id: string;
  businessId: string;
  businessName: string;
  name: string;
  description: string;
  pointsCost: number;
  category: RewardCategory;
}

export interface Redemption {
  id: string;
  rewardName: string;
  businessName: string;
  pointsCost: number;
  code: string;
  at: string;
  status: "ready" | "used";
}

export interface CustomerActivity {
  id: string;
  businessId: string;
  businessName: string;
  type: TransactionType;
  description: string;
  points: number;
  amount: number | null;
  at: string;
}

export interface DiscoverBusiness {
  id: string;
  name: string;
  category: string;
  city: string;
  distanceKm: number;
  welcomeBonus: number;
  cardColor: string;
}
