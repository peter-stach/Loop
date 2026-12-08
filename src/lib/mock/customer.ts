import type {
  CustomerActivity,
  CustomerProfile,
  CustomerReward,
  DiscoverBusiness,
  LoopLevel,
  Membership,
  Redemption,
} from "@/lib/types";

export const loopLevels: LoopLevel[] = [
  { id: "member", name: "Member", minXp: 0 },
  { id: "silver", name: "Silver", minXp: 1000 },
  { id: "gold", name: "Gold", minXp: 2000 },
  { id: "platinum", name: "Platinum", minXp: 3500 },
];

export const customerProfile: CustomerProfile = {
  id: "cus_lena",
  firstName: "Lena",
  lastName: "Horváth",
  email: "lena.horvath@gmail.com",
  phone: "+421 905 214 778",
  city: "Bratislava",
  birthday: "1994-04-17",
  memberSince: "2025-02-08",
  xp: 2340,
  preferences: { email: true, push: true, offers: false, monthlySummary: true },
};

export const memberships: Membership[] = [
  { id: "ms_morgenrot", businessId: "biz_morgenrot", businessName: "Kaffee Morgenrot", category: "Café", city: "Bratislava Old Town", cardColor: "#B4421E", cardNumber: "4821 0093 7710", tier: "Gold", points: 1240, joinedAt: "2025-02-08" },
  { id: "ms_kinetic", businessId: "biz_kinetic", businessName: "Kinetic Fitness Studio", category: "Fitness", city: "Bratislava", cardColor: "#1E1C1A", cardNumber: "5530 1288 0412", tier: "Silver", points: 2150, joinedAt: "2025-03-02" },
  { id: "ms_greenbowl", businessId: "biz_greenbowl", businessName: "Green Bowl", category: "Restaurant", city: "Vienna Mariahilf", cardColor: "#23443A", cardNumber: "6012 7745 2290", tier: "Member", points: 1050, joinedAt: "2025-09-19" },
  { id: "ms_artforum", businessId: "biz_artforum", businessName: "Artforum Books", category: "Bookshop", city: "Bratislava", cardColor: "#43263D", cardNumber: "7104 3361 0057", tier: "Member", points: 380, joinedAt: "2026-01-11" },
];

export const customerRewards: CustomerReward[] = [
  { id: "cr_cappuccino", businessId: "biz_morgenrot", businessName: "Kaffee Morgenrot", name: "Free cappuccino", description: "Any size, any milk.", pointsCost: 180, category: "drink" },
  { id: "cr_croissant", businessId: "biz_morgenrot", businessName: "Kaffee Morgenrot", name: "Butter croissant", description: "Baked fresh every morning.", pointsCost: 150, category: "food" },
  { id: "cr_tote", businessId: "biz_morgenrot", businessName: "Kaffee Morgenrot", name: "Morgenrot canvas tote", description: "Organic cotton, printed in Vienna.", pointsCost: 600, category: "merch" },
  { id: "cr_workshop", businessId: "biz_morgenrot", businessName: "Kaffee Morgenrot", name: "Home barista workshop", description: "90 minutes with the head roaster.", pointsCost: 1500, category: "experience" },
  { id: "cr_guest", businessId: "biz_kinetic", businessName: "Kinetic Fitness Studio", name: "Guest pass for a friend", description: "One day access for a friend.", pointsCost: 800, category: "experience" },
  { id: "cr_pt", businessId: "biz_kinetic", businessName: "Kinetic Fitness Studio", name: "Personal training session", description: "45 minutes with a coach of your choice.", pointsCost: 2000, category: "experience" },
  { id: "cr_shake", businessId: "biz_kinetic", businessName: "Kinetic Fitness Studio", name: "Protein shake", description: "Any flavour from the studio bar.", pointsCost: 250, category: "drink" },
  { id: "cr_bowl", businessId: "biz_greenbowl", businessName: "Green Bowl", name: "€5 off any bowl", description: "Valid on dine-in and takeaway.", pointsCost: 500, category: "discount" },
  { id: "cr_lemonade", businessId: "biz_greenbowl", businessName: "Green Bowl", name: "House lemonade", description: "Ginger-lime or hibiscus.", pointsCost: 200, category: "drink" },
  { id: "cr_book", businessId: "biz_artforum", businessName: "Artforum Books", name: "15% off one book", description: "Excludes pre-orders.", pointsCost: 400, category: "discount" },
];

export const redemptions: Redemption[] = [
  { id: "rd_1", rewardName: "Free cappuccino", businessName: "Kaffee Morgenrot", pointsCost: 180, code: "MRG-4K7Q", at: "2026-11-29T09:40:00+01:00", status: "used" },
  { id: "rd_2", rewardName: "Protein shake", businessName: "Kinetic Fitness Studio", pointsCost: 250, code: "KIN-8Z2M", at: "2026-12-01T18:05:00+01:00", status: "ready" },
];

export const customerActivity: CustomerActivity[] = [
  { id: "ca_01", businessId: "biz_morgenrot", businessName: "Kaffee Morgenrot", type: "earn", description: "Flat white, croissant", points: 78, amount: 7.8, at: "2026-12-03T08:42:00+01:00" },
  { id: "ca_02", businessId: "biz_kinetic", businessName: "Kinetic Fitness Studio", type: "earn", description: "Class check-in · Vinyasa Flow", points: 50, amount: null, at: "2026-12-02T18:30:00+01:00" },
  { id: "ca_03", businessId: "biz_kinetic", businessName: "Kinetic Fitness Studio", type: "redeem", description: "Protein shake", points: -250, amount: null, at: "2026-12-01T18:05:00+01:00" },
  { id: "ca_04", businessId: "biz_artforum", businessName: "Artforum Books", type: "earn", description: "“The Years”, Annie Ernaux", points: 190, amount: 18.9, at: "2026-11-30T15:12:00+01:00" },
  { id: "ca_05", businessId: "biz_morgenrot", businessName: "Kaffee Morgenrot", type: "redeem", description: "Free cappuccino", points: -180, amount: null, at: "2026-11-29T09:40:00+01:00" },
  { id: "ca_06", businessId: "biz_greenbowl", businessName: "Green Bowl", type: "earn", description: "Tokyo bowl, lemonade", points: 154, amount: 15.4, at: "2026-11-27T12:48:00+01:00" },
  { id: "ca_07", businessId: "biz_morgenrot", businessName: "Kaffee Morgenrot", type: "bonus", description: "Double points weekend", points: 64, amount: null, at: "2026-11-23T10:15:00+01:00" },
  { id: "ca_08", businessId: "biz_morgenrot", businessName: "Kaffee Morgenrot", type: "earn", description: "2× cappuccino", points: 64, amount: 6.4, at: "2026-11-23T10:15:00+01:00" },
  { id: "ca_09", businessId: "biz_kinetic", businessName: "Kinetic Fitness Studio", type: "earn", description: "Monthly membership", points: 590, amount: 59, at: "2026-11-20T07:00:00+01:00" },
  { id: "ca_10", businessId: "biz_greenbowl", businessName: "Green Bowl", type: "bonus", description: "Referral bonus — Peter B.", points: 200, amount: null, at: "2026-11-18T13:02:00+01:00" },
  { id: "ca_11", businessId: "biz_artforum", businessName: "Artforum Books", type: "expiry", description: "Points expired", points: -40, amount: null, at: "2026-11-11T03:00:00+01:00" },
  { id: "ca_12", businessId: "biz_morgenrot", businessName: "Kaffee Morgenrot", type: "earn", description: "Beans 250 g, espresso", points: 192, amount: 19.2, at: "2026-11-09T11:20:00+01:00" },
];

export const discoverBusinesses: DiscoverBusiness[] = [
  { id: "biz_mlynica", name: "Mlynica Bakery", category: "Bakery", city: "Bratislava Old Town", distanceKm: 0.6, welcomeBonus: 100, cardColor: "#8C7458" },
  { id: "biz_pilatesloft", name: "Pilates Loft", category: "Wellness", city: "Bratislava Ružinov", distanceKm: 2.4, welcomeBonus: 250, cardColor: "#1E2B44" },
  { id: "biz_vinoteka", name: "Vinotéka Hradná", category: "Wine bar", city: "Bratislava Castle District", distanceKm: 1.1, welcomeBonus: 150, cardColor: "#43263D" },
];
