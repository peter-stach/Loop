import type {
  BusinessAccount,
  BusinessOverview,
  Invoice,
  Location,
  LoyaltyProgram,
  Member,
  PointsSettings,
  Reward,
  Transaction,
} from "@/lib/types";
import { pick, seededRandom } from "./random";

export const businessAccount: BusinessAccount = {
  id: "biz_morgenrot",
  name: "Kaffee Morgenrot",
  legalName: "Kaffee Morgenrot GmbH",
  category: "Café",
  vatId: "ATU48213907",
  email: "hello@morgenrot.at",
  phone: "+43 1 522 48 10",
  website: "morgenrot.at",
  address: "Kirchengasse 21, 1070 Vienna, Austria",
  plan: "professional",
  cycle: "monthly",
  renewsAt: "2026-12-14T00:00:00+01:00",
  owner: { name: "Jana Leitner", firstName: "Jana", email: "jana@morgenrot.at", role: "Owner" },
};

export const cardColors = [
  { id: "ember", label: "Ember", value: "#B4421E" },
  { id: "graphite", label: "Graphite", value: "#1E1C1A" },
  { id: "forest", label: "Forest", value: "#23443A" },
  { id: "navy", label: "Navy", value: "#1E2B44" },
  { id: "plum", label: "Plum", value: "#43263D" },
  { id: "sand", label: "Sand", value: "#8C7458" },
] as const;

export const loyaltyProgram: LoyaltyProgram = {
  name: "Morgenrot Friends",
  description: "Collect points with every coffee and unlock perks as you become a regular.",
  cardColor: cardColors[0].value,
  active: true,
  tiers: [
    { id: "tier_regular", name: "Regular", minXp: 0, multiplier: 1, perks: "Collect points on every purchase" },
    { id: "tier_silver", name: "Silver", minXp: 500, multiplier: 1.25, perks: "Free oat milk upgrade, birthday drink" },
    { id: "tier_gold", name: "Gold", minXp: 1500, multiplier: 1.5, perks: "Priority pre-orders, seasonal tastings" },
  ],
};

export const pointsSettings: PointsSettings = {
  pointsPerEuro: 10,
  xpPerVisit: 15,
  xpPerEuro: 2,
  welcomeBonus: 100,
  birthdayBonus: 150,
  referralBonus: 200,
  expiryMonths: 12,
  rounding: "down",
  minimumSpend: 2,
};

export const locations: Location[] = [
  { id: "loc_neubau", name: "Neubau", address: "Kirchengasse 21", city: "1070 Vienna", manager: "Clemens Bauer", staff: 7, members: 1284, monthlyVisits: 5420, status: "open", openingHours: "Mon–Fri 7:00–19:00, Sat–Sun 8:00–18:00" },
  { id: "loc_leopoldstadt", name: "Leopoldstadt", address: "Karmelitermarkt 4", city: "1020 Vienna", manager: "Sophie Wagner", staff: 5, members: 962, monthlyVisits: 3980, status: "open", openingHours: "Mon–Sat 7:30–18:00" },
  { id: "loc_bratislava", name: "Bratislava Old Town", address: "Panská 12", city: "811 01 Bratislava", manager: "Michal Kráľ", staff: 4, members: 601, monthlyVisits: 2310, status: "open", openingHours: "Mon–Sun 8:00–20:00" },
];

export const rewards: Reward[] = [
  { id: "rw_cappuccino", name: "Free cappuccino", description: "Any size, any milk. Redeemable at all locations.", pointsCost: 180, category: "drink", status: "active", redemptions: 1284, stock: null },
  { id: "rw_filter", name: "Filter coffee of the day", description: "Our rotating single-origin filter, freshly brewed.", pointsCost: 120, category: "drink", status: "active", redemptions: 942, stock: null },
  { id: "rw_croissant", name: "Butter croissant", description: "Baked every morning by Brotzeit Bäckerei.", pointsCost: 150, category: "food", status: "active", redemptions: 611, stock: null },
  { id: "rw_oat", name: "Oat milk upgrade", description: "Swap to oat milk on any drink, on the house.", pointsCost: 40, category: "drink", status: "active", redemptions: 488, stock: null },
  { id: "rw_beans", name: "10% off coffee beans", description: "Applies to one bag of 250 g or 1 kg beans.", pointsCost: 300, category: "discount", status: "active", redemptions: 205, stock: null },
  { id: "rw_tote", name: "Morgenrot canvas tote", description: "Heavy organic cotton, screen-printed in Vienna.", pointsCost: 600, category: "merch", status: "active", redemptions: 74, stock: 36 },
  { id: "rw_workshop", name: "Home barista workshop", description: "90-minute session with our head roaster. Gold members only.", pointsCost: 1500, category: "experience", status: "active", redemptions: 18, stock: 8, minTier: "tier_gold" },
  { id: "rw_cake", name: "Seasonal cake slice", description: "Winter spiced carrot cake with brown butter frosting.", pointsCost: 220, category: "food", status: "draft", redemptions: 0, stock: null },
  { id: "rw_holiday", name: "Holiday blend 250 g", description: "Limited 2025 holiday blend — sold out.", pointsCost: 450, category: "merch", status: "archived", redemptions: 132, stock: 0 },
];

const firstNames = ["Anna", "Lukas", "Sophie", "David", "Marie", "Felix", "Laura", "Jakob", "Katarína", "Martin", "Elena", "Paul", "Hannah", "Tobias", "Julia", "Simon", "Lea", "Matej", "Nina", "Florian", "Veronika", "Maximilian", "Clara", "Adrian", "Theresa", "Peter", "Lena", "Moritz"];
const lastNames = ["Gruber", "Huber", "Wagner", "Pichler", "Steiner", "Moser", "Mayer", "Hofer", "Novák", "Kováč", "Bauer", "Winkler", "Horváth", "Lang", "Berger", "Fuchs", "Eder", "Schmid", "Baláž", "Weber", "Brunner", "Krajčí", "Aigner", "Wolf", "Haas", "Tóth", "Horváth", "Leitner"];

function slug(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function isoDaysAgo(days: number, hour = 9, minute = 0) {
  const date = new Date(Date.UTC(2026, 11, 3, hour - 1, minute));
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString();
}

function tierForXp(xp: number) {
  const tiers = [...loyaltyProgram.tiers].sort((a, b) => b.minXp - a.minXp);
  return tiers.find((tier) => xp >= tier.minXp)?.id ?? tiers[tiers.length - 1].id;
}

const memberRandom = seededRandom(7);

export const members: Member[] = firstNames.map((firstName, index) => {
  const lastName = lastNames[index];
  const visits = Math.round(4 + memberRandom() * 140);
  const avgBasket = 4.2 + memberRandom() * 6.5;
  const totalSpend = Math.round(visits * avgBasket * 100) / 100;
  const xp = Math.round(visits * 15 + totalSpend * 2);
  const lifetimePoints = Math.round(totalSpend * 10 + 100);
  const points = Math.round(lifetimePoints * (0.15 + memberRandom() * 0.35));
  const location = locations[index % 3 === 2 ? 2 : index % 2];
  return {
    id: `mem_${(3100 + index * 47).toString()}`,
    name: `${firstName} ${lastName}`,
    email: `${slug(firstName)}.${slug(lastName)}@${pick(memberRandom, ["gmail.com", "gmx.at", "outlook.com", "icloud.com", "azet.sk"])}`,
    phone: `+43 6${Math.floor(60 + memberRandom() * 39)} ${Math.floor(100 + memberRandom() * 899)} ${Math.floor(1000 + memberRandom() * 8999)}`,
    birthday: `19${Math.floor(70 + memberRandom() * 30)}-${String(1 + Math.floor(memberRandom() * 12)).padStart(2, "0")}-${String(1 + Math.floor(memberRandom() * 28)).padStart(2, "0")}`,
    tierId: tierForXp(xp),
    points,
    lifetimePoints,
    xp,
    visits,
    totalSpend,
    lastVisitAt: (() => {
      const daysAgo = Math.floor(memberRandom() * (index % 5 === 4 ? 70 : 12));
      return isoDaysAgo(daysAgo, 7 + Math.floor(memberRandom() * (daysAgo === 0 ? 3 : 11)), Math.floor(memberRandom() * 59));
    })(),
    joinedAt: isoDaysAgo(60 + Math.floor(memberRandom() * 560)),
    homeLocationId: location.id,
    marketingConsent: memberRandom() > 0.3,
  };
});

const txRandom = seededRandom(42);
const earnDescriptions = ["Cappuccino, croissant", "Flat white", "Filter coffee, banana bread", "2× latte, pain au chocolat", "Beans 250 g, espresso", "Breakfast menu", "Chai latte", "Matcha latte, cookie"];

export const transactions: Transaction[] = Array.from({ length: 72 }, (_, index) => {
  const member = members[Math.floor(txRandom() * members.length)];
  const roll = txRandom();
  const type: Transaction["type"] =
    roll < 0.68 ? "earn" : roll < 0.86 ? "redeem" : roll < 0.93 ? "bonus" : roll < 0.97 ? "adjustment" : "expiry";
  const locationId = member.homeLocationId;
  const daysAgo = Math.floor(index / 2.4);
  const at = isoDaysAgo(daysAgo, 7 + Math.floor(txRandom() * (daysAgo === 0 ? 3 : 12)), Math.floor(txRandom() * 59));
  const id = `txn_${(982_400 - index * 13).toString(36).toUpperCase()}`;
  const base = { id, at, memberId: member.id, memberName: member.name, locationId };
  switch (type) {
    case "earn": {
      const amount = Math.round((3.4 + txRandom() * 18) * 10) / 10;
      return { ...base, type, amount, points: Math.floor(amount * 10), description: pick(txRandom, earnDescriptions) };
    }
    case "redeem": {
      const reward = pick(txRandom, rewards.filter((r) => r.status === "active"));
      return { ...base, type, amount: null, points: -reward.pointsCost, description: reward.name };
    }
    case "bonus":
      return { ...base, type, amount: null, points: pick(txRandom, [100, 150, 200]), description: pick(txRandom, ["Birthday bonus", "Referral bonus", "Double points weekend"]) };
    case "adjustment":
      return { ...base, type, amount: null, points: pick(txRandom, [50, -30, 80]), description: "Manual correction by staff" };
    default:
      return { ...base, type, amount: null, points: -pick(txRandom, [60, 120, 240]), description: "Points expired after 12 months" };
  }
}).sort((a, b) => b.at.localeCompare(a.at));

// Keep each member's last visit consistent with their newest transaction.
for (const member of members) {
  const latest = transactions.find((transaction) => transaction.memberId === member.id);
  if (latest && latest.at > member.lastVisitAt) member.lastVisitAt = latest.at;
}

const seriesRandom = seededRandom(11);

export const businessOverview: BusinessOverview = {
  metrics: [
    { label: "Active members", value: 2847, format: "number", change: 4.1, hint: "Members with a visit in the last 90 days" },
    { label: "Points issued", value: 184_250, format: "compact", change: 8.6, hint: "Last 30 days" },
    { label: "Rewards redeemed", value: 612, format: "number", change: 12.3, hint: "Last 30 days" },
    { label: "Repeat visit rate", value: 38.4, format: "percent", change: -1.2, hint: "Members with 2+ visits in 30 days" },
  ],
  visits: Array.from({ length: 30 }, (_, index) => {
    const date = new Date(Date.UTC(2026, 10, 4 + index, 12));
    const weekday = date.getUTCDay();
    const weekend = weekday === 0 || weekday === 6;
    const visits = Math.round((weekend ? 470 : 390) + seriesRandom() * 90 + index * 2.4);
    return {
      label: `${date.getUTCDate()} ${date.getUTCMonth() === 10 ? "Nov" : "Dec"}`,
      value: visits,
      secondary: Math.round(visits * (0.045 + seriesRandom() * 0.03)),
    };
  }),
  tierDistribution: [
    { tierId: "tier_regular", count: 1912 },
    { tierId: "tier_silver", count: 681 },
    { tierId: "tier_gold", count: 254 },
  ],
  topRewards: [
    { rewardId: "rw_cappuccino", redemptions: 214 },
    { rewardId: "rw_filter", redemptions: 156 },
    { rewardId: "rw_croissant", redemptions: 102 },
    { rewardId: "rw_oat", redemptions: 87 },
    { rewardId: "rw_beans", redemptions: 33 },
  ],
};

export const invoices: Invoice[] = Array.from({ length: 6 }, (_, index) => {
  const date = new Date(Date.UTC(2026, 10 - index, 14, 8));
  return {
    id: `inv_${index}`,
    number: `LOOP-2026-${String(4812 - index * 211).padStart(5, "0")}`,
    issuedAt: date.toISOString(),
    amount: 49,
    status: "paid",
  };
});

export const teamMembers = [
  { id: "usr_1", name: "Jana Leitner", email: "jana@morgenrot.at", role: "Owner" },
  { id: "usr_2", name: "Clemens Bauer", email: "clemens@morgenrot.at", role: "Manager" },
  { id: "usr_3", name: "Sophie Wagner", email: "sophie@morgenrot.at", role: "Manager" },
  { id: "usr_4", name: "Michal Kráľ", email: "michal@morgenrot.at", role: "Staff" },
];
