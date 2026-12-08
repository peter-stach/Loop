import type { Tone } from "@/components/shared/status-badge";
import type {
  ActivityType,
  BusinessStatus,
  LoopLevelId,
  PlanId,
  RewardCategory,
  RewardStatus,
  SubscriptionStatus,
  TransactionType,
} from "@/lib/types";

type Meta = { label: string; tone: Tone };

export const businessStatusMeta: Record<BusinessStatus, Meta> = {
  active: { label: "Active", tone: "success" },
  pending: { label: "Pending approval", tone: "warning" },
  onboarding: { label: "Onboarding", tone: "info" },
  suspended: { label: "Suspended", tone: "danger" },
  rejected: { label: "Rejected", tone: "neutral" },
};

export const subscriptionStatusMeta: Record<SubscriptionStatus, Meta> = {
  active: { label: "Active", tone: "success" },
  trialing: { label: "Trial", tone: "info" },
  past_due: { label: "Past due", tone: "danger" },
  canceled: { label: "Canceled", tone: "neutral" },
};

export const rewardStatusMeta: Record<RewardStatus, Meta> = {
  active: { label: "Active", tone: "success" },
  draft: { label: "Draft", tone: "neutral" },
  archived: { label: "Archived", tone: "neutral" },
};

export const transactionTypeMeta: Record<TransactionType, Meta> = {
  earn: { label: "Earned", tone: "success" },
  redeem: { label: "Redeemed", tone: "brand" },
  bonus: { label: "Bonus", tone: "info" },
  adjustment: { label: "Adjustment", tone: "neutral" },
  expiry: { label: "Expired", tone: "warning" },
};

export const activityTypeMeta: Record<ActivityType, Meta> = {
  signup: { label: "Sign-up", tone: "info" },
  approval: { label: "Approval", tone: "success" },
  subscription: { label: "Billing", tone: "brand" },
  redemption: { label: "Loyalty", tone: "warning" },
  system: { label: "System", tone: "neutral" },
};

export const planLabels: Record<PlanId, string> = {
  starter: "Starter",
  professional: "Professional",
  business: "Business",
};

export const levelLabels: Record<LoopLevelId, string> = {
  member: "Member",
  silver: "Silver",
  gold: "Gold",
  platinum: "Platinum",
};

export const rewardCategoryLabels: Record<RewardCategory, string> = {
  drink: "Drink",
  food: "Food",
  discount: "Discount",
  merch: "Merchandise",
  experience: "Experience",
};
