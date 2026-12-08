import type { Plan } from "@/lib/types";

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For a single shop launching its first loyalty program.",
    priceMonthly: 19,
    priceYearly: 190,
    limits: { members: 500, locations: 1, staff: 3 },
    features: [
      "Up to 500 active members",
      "1 location",
      "Points & rewards catalogue",
      "Digital membership cards",
      "Email support",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    description: "For growing businesses that want tiers, insights and more locations.",
    priceMonthly: 49,
    priceYearly: 490,
    limits: { members: 5000, locations: 5, staff: 20 },
    features: [
      "Up to 5,000 active members",
      "Up to 5 locations",
      "Tiers, XP and bonus campaigns",
      "Customer profiles & segments",
      "Exports and monthly reports",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    id: "business",
    name: "Business",
    description: "For multi-site brands with advanced needs and integrations.",
    priceMonthly: 129,
    priceYearly: 1290,
    limits: { members: null, locations: null, staff: null },
    features: [
      "Unlimited members",
      "Unlimited locations",
      "POS & API integrations",
      "Roles and permissions",
      "Dedicated success manager",
      "99.9% uptime SLA",
    ],
  },
];

export function getPlan(id: Plan["id"]) {
  return plans.find((plan) => plan.id === id) ?? plans[0];
}
