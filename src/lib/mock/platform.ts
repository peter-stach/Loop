import type {
  OnboardingStep,
  PlatformBusiness,
  PlatformCustomer,
  PlatformEvent,
  Subscription,
  TimePoint,
} from "@/lib/types";

const STEP_LABELS: [OnboardingStep["id"], string][] = [
  ["account", "Account created"],
  ["verification", "Business verified"],
  ["program", "Loyalty program configured"],
  ["location", "First location added"],
  ["first-transaction", "First transaction recorded"],
];

function onboarding(completed: number): OnboardingStep[] {
  return STEP_LABELS.map(([id, label], index) => ({ id, label, done: index < completed }));
}

type BusinessSeed = Omit<PlatformBusiness, "onboarding" | "legalName" | "vatId" | "registrationNumber"> & {
  steps: number;
  legalSuffix: string;
  vatPrefix: string;
};

const seeds: BusinessSeed[] = [
  { id: "biz_morgenrot", name: "Kaffee Morgenrot", legalSuffix: "GmbH", vatPrefix: "ATU", category: "Café", city: "Vienna", country: "Austria", countryCode: "AT", plan: "professional", status: "active", customers: 2847, locations: 3, mrr: 49, joinedAt: "2025-03-14", owner: { name: "Jana Leitner", email: "jana@morgenrot.at" }, steps: 5 },
  { id: "biz_fjord", name: "Fjord Coffee Roasters", legalSuffix: "ApS", vatPrefix: "DK", category: "Coffee roaster", city: "Copenhagen", country: "Denmark", countryCode: "DK", plan: "business", status: "active", customers: 9412, locations: 7, mrr: 129, joinedAt: "2024-11-02", owner: { name: "Mads Kristensen", email: "mads@fjordcoffee.dk" }, steps: 5 },
  { id: "biz_kinetic", name: "Kinetic Fitness Studio", legalSuffix: "s.r.o.", vatPrefix: "SK", category: "Fitness", city: "Bratislava", country: "Slovakia", countryCode: "SK", plan: "professional", status: "active", customers: 1630, locations: 2, mrr: 49, joinedAt: "2025-01-21", owner: { name: "Tomáš Kováč", email: "tomas@kinetic.sk" }, steps: 5 },
  { id: "biz_laurent", name: "Maison Laurent", legalSuffix: "SARL", vatPrefix: "FR", category: "Bakery", city: "Lyon", country: "France", countryCode: "FR", plan: "professional", status: "active", customers: 3105, locations: 4, mrr: 49, joinedAt: "2024-09-18", owner: { name: "Claire Laurent", email: "claire@maisonlaurent.fr" }, steps: 5 },
  { id: "biz_marconi", name: "Libreria Marconi", legalSuffix: "S.r.l.", vatPrefix: "IT", category: "Bookshop", city: "Milan", country: "Italy", countryCode: "IT", plan: "starter", status: "active", customers: 412, locations: 1, mrr: 19, joinedAt: "2025-06-03", owner: { name: "Giulia Marconi", email: "giulia@libreriamarconi.it" }, steps: 5 },
  { id: "biz_greenbowl", name: "Green Bowl", legalSuffix: "GmbH", vatPrefix: "DE", category: "Restaurant", city: "Berlin", country: "Germany", countryCode: "DE", plan: "business", status: "active", customers: 12480, locations: 11, mrr: 129, joinedAt: "2024-07-09", owner: { name: "Felix Brandt", email: "felix@greenbowl.de" }, steps: 5 },
  { id: "biz_novak", name: "Barbershop Novák", legalSuffix: "s.r.o.", vatPrefix: "CZ", category: "Barber", city: "Prague", country: "Czechia", countryCode: "CZ", plan: "starter", status: "active", customers: 386, locations: 1, mrr: 19, joinedAt: "2025-08-27", owner: { name: "Petr Novák", email: "petr@barbernovak.cz" }, steps: 5 },
  { id: "biz_velo", name: "Velo Werkstatt", legalSuffix: "AG", vatPrefix: "CHE", category: "Bike shop", city: "Zurich", country: "Switzerland", countryCode: "CH", plan: "professional", status: "active", customers: 978, locations: 2, mrr: 49, joinedAt: "2025-02-11", owner: { name: "Lukas Meier", email: "lukas@velowerkstatt.ch" }, steps: 5 },
  { id: "biz_artforum", name: "Artforum Books", legalSuffix: "s.r.o.", vatPrefix: "SK", category: "Bookshop", city: "Bratislava", country: "Slovakia", countryCode: "SK", plan: "starter", status: "active", customers: 521, locations: 1, mrr: 19, joinedAt: "2025-04-30", owner: { name: "Zuzana Hudecová", email: "zuzana@artforum.sk" }, steps: 5 },
  { id: "biz_saltwater", name: "Saltwater Poke", legalSuffix: "B.V.", vatPrefix: "NL", category: "Restaurant", city: "Amsterdam", country: "Netherlands", countryCode: "NL", plan: "professional", status: "active", customers: 2214, locations: 3, mrr: 49, joinedAt: "2025-05-16", owner: { name: "Daan de Vries", email: "daan@saltwater.nl" }, steps: 5 },
  { id: "biz_lumen", name: "Lumen Yoga", legalSuffix: "Sp. z o.o.", vatPrefix: "PL", category: "Wellness", city: "Kraków", country: "Poland", countryCode: "PL", plan: "professional", status: "onboarding", customers: 64, locations: 1, mrr: 49, joinedAt: "2026-11-19", owner: { name: "Agnieszka Wójcik", email: "aga@lumenyoga.pl" }, steps: 3 },
  { id: "biz_brot", name: "Brotzeit Bäckerei", legalSuffix: "GmbH", vatPrefix: "DE", category: "Bakery", city: "Munich", country: "Germany", countryCode: "DE", plan: "business", status: "onboarding", customers: 0, locations: 5, mrr: 129, joinedAt: "2026-11-25", owner: { name: "Sebastian Huber", email: "s.huber@brotzeit.de" }, steps: 4 },
  { id: "biz_cerveceria", name: "Cervecería Norte", legalSuffix: "S.L.", vatPrefix: "ES", category: "Bar", city: "Bilbao", country: "Spain", countryCode: "ES", plan: "starter", status: "onboarding", customers: 0, locations: 1, mrr: 19, joinedAt: "2026-11-28", owner: { name: "Iker Etxeberria", email: "iker@cervecerianorte.es" }, steps: 2 },
  { id: "biz_tinta", name: "Tinta Stationery", legalSuffix: "Lda.", vatPrefix: "PT", category: "Retail", city: "Lisbon", country: "Portugal", countryCode: "PT", plan: "starter", status: "pending", customers: 0, locations: 1, mrr: 0, joinedAt: "2026-12-02", submittedAt: "2026-12-02T16:42:00+01:00", owner: { name: "Inês Carvalho", email: "ines@tinta.pt" }, steps: 1 },
  { id: "biz_alpenglow", name: "Alpenglow Ski Rental", legalSuffix: "GmbH", vatPrefix: "ATU", category: "Sports rental", city: "Innsbruck", country: "Austria", countryCode: "AT", plan: "professional", status: "pending", customers: 0, locations: 3, mrr: 0, joinedAt: "2026-12-01", submittedAt: "2026-12-01T09:15:00+01:00", owner: { name: "Katharina Gruber", email: "k.gruber@alpenglow.at" }, steps: 1 },
  { id: "biz_sauna", name: "Löyly Sauna Club", legalSuffix: "Oy", vatPrefix: "FI", category: "Wellness", city: "Helsinki", country: "Finland", countryCode: "FI", plan: "professional", status: "pending", customers: 0, locations: 1, mrr: 0, joinedAt: "2026-12-03", submittedAt: "2026-12-03T08:05:00+01:00", owner: { name: "Aino Virtanen", email: "aino@loyly.fi" }, steps: 1 },
  { id: "biz_pasta", name: "Pasta Fresca Ottavio", legalSuffix: "S.r.l.", vatPrefix: "IT", category: "Restaurant", city: "Bologna", country: "Italy", countryCode: "IT", plan: "starter", status: "pending", customers: 0, locations: 1, mrr: 0, joinedAt: "2026-11-30", submittedAt: "2026-11-30T19:30:00+01:00", owner: { name: "Ottavio Russo", email: "ottavio@pastafresca.it" }, steps: 1 },
  { id: "biz_kvetinarstvo", name: "Kvetinárstvo Flóra", legalSuffix: "s.r.o.", vatPrefix: "SK", category: "Florist", city: "Košice", country: "Slovakia", countryCode: "SK", plan: "starter", status: "suspended", customers: 143, locations: 1, mrr: 0, joinedAt: "2025-03-02", owner: { name: "Mária Horváthová", email: "maria@flora.sk" }, steps: 5 },
  { id: "biz_quickwash", name: "QuickWash Car Care", legalSuffix: "Kft.", vatPrefix: "HU", category: "Car wash", city: "Budapest", country: "Hungary", countryCode: "HU", plan: "professional", status: "suspended", customers: 804, locations: 2, mrr: 0, joinedAt: "2024-12-12", owner: { name: "Bence Szabó", email: "bence@quickwash.hu" }, steps: 5 },
  { id: "biz_nordlys", name: "Nordlys Bakehouse", legalSuffix: "AS", vatPrefix: "NO", category: "Bakery", city: "Oslo", country: "Norway", countryCode: "NO", plan: "professional", status: "active", customers: 1922, locations: 2, mrr: 49, joinedAt: "2025-07-07", owner: { name: "Ingrid Solberg", email: "ingrid@nordlys.no" }, steps: 5 },
  { id: "biz_cinque", name: "Cinque Gelato", legalSuffix: "S.r.l.", vatPrefix: "IT", category: "Ice cream", city: "Florence", country: "Italy", countryCode: "IT", plan: "starter", status: "active", customers: 688, locations: 1, mrr: 19, joinedAt: "2025-05-22", owner: { name: "Marco Bellini", email: "marco@cinquegelato.it" }, steps: 5 },
  { id: "biz_hop", name: "Hop & Barrel Taproom", legalSuffix: "Ltd", vatPrefix: "IE", category: "Bar", city: "Dublin", country: "Ireland", countryCode: "IE", plan: "professional", status: "active", customers: 1489, locations: 1, mrr: 49, joinedAt: "2025-09-04", owner: { name: "Ciarán Byrne", email: "ciaran@hopbarrel.ie" }, steps: 5 },
];

export const platformBusinesses: PlatformBusiness[] = seeds.map(
  ({ steps, legalSuffix, vatPrefix, ...business }, index) => ({
    ...business,
    legalName: `${business.name} ${legalSuffix}`,
    vatId: `${vatPrefix}${(48_213_907 + index * 7_301_113).toString().slice(0, 8)}`,
    registrationNumber: `${business.countryCode}-${(204_118 + index * 3_917).toString()}`,
    onboarding: onboarding(steps),
  }),
);

const customerSeeds: [string, string, string, number, number, PlatformCustomer["level"], PlatformCustomer["status"], string, string][] = [
  ["Lena Horváth", "Bratislava", "SK", 4, 4820, "gold", "active", "2025-02-08", "2026-12-03T09:12:00+01:00"],
  ["Jonas Weber", "Vienna", "AT", 3, 2140, "silver", "active", "2025-04-19", "2026-12-02T18:40:00+01:00"],
  ["Sofie Andersen", "Copenhagen", "DK", 2, 9310, "platinum", "active", "2024-11-12", "2026-12-03T08:02:00+01:00"],
  ["Mateo García", "Bilbao", "ES", 1, 120, "member", "active", "2026-11-29", "2026-11-30T12:20:00+01:00"],
  ["Emma Schulz", "Berlin", "DE", 4, 6740, "gold", "active", "2024-08-03", "2026-12-01T19:44:00+01:00"],
  ["Luca Ferraro", "Milan", "IT", 2, 860, "member", "inactive", "2025-06-15", "2026-07-18T11:05:00+01:00"],
  ["Chloé Martin", "Lyon", "FR", 3, 3320, "silver", "active", "2024-10-01", "2026-12-02T07:55:00+01:00"],
  ["Jakub Dvořák", "Prague", "CZ", 2, 1510, "silver", "active", "2025-09-02", "2026-11-28T16:31:00+01:00"],
  ["Anna Kowalska", "Kraków", "PL", 1, 250, "member", "active", "2026-11-21", "2026-12-02T20:15:00+01:00"],
  ["Noah Bakker", "Amsterdam", "NL", 3, 4105, "gold", "active", "2025-05-20", "2026-12-03T07:40:00+01:00"],
  ["Ingrid Berg", "Oslo", "NO", 2, 2290, "silver", "active", "2025-07-11", "2026-11-30T09:10:00+01:00"],
  ["Sean Murphy", "Dublin", "IE", 1, 640, "member", "active", "2025-09-12", "2026-12-01T22:03:00+01:00"],
  ["Tereza Nováková", "Prague", "CZ", 2, 1890, "silver", "inactive", "2025-03-27", "2026-06-02T13:30:00+01:00"],
  ["Lukas Hofer", "Vienna", "AT", 4, 7880, "platinum", "active", "2025-01-05", "2026-12-03T10:02:00+01:00"],
  ["Martina Rossi", "Florence", "IT", 1, 430, "member", "active", "2025-06-01", "2026-11-26T15:00:00+01:00"],
  ["Peter Baláž", "Bratislava", "SK", 3, 2960, "silver", "active", "2025-02-24", "2026-12-02T12:48:00+01:00"],
  ["Eva Lindqvist", "Helsinki", "FI", 1, 0, "member", "active", "2026-12-03", "2026-12-03T08:30:00+01:00"],
  ["Daniel Fischer", "Zurich", "CH", 2, 1745, "silver", "active", "2025-02-16", "2026-11-29T10:20:00+01:00"],
  ["Hannah Keller", "Munich", "DE", 2, 990, "member", "inactive", "2025-04-04", "2026-08-30T17:10:00+01:00"],
  ["Ricardo Sousa", "Lisbon", "PT", 1, 310, "member", "active", "2026-10-14", "2026-11-27T19:20:00+01:00"],
  ["Zsófia Tóth", "Budapest", "HU", 2, 2410, "silver", "active", "2025-01-30", "2026-12-01T08:15:00+01:00"],
  ["Oliver Jensen", "Copenhagen", "DK", 3, 5630, "gold", "active", "2024-12-08", "2026-12-02T15:25:00+01:00"],
];

export const platformCustomers: PlatformCustomer[] = customerSeeds.map(
  ([name, city, countryCode, memberships, totalPoints, level, status, joinedAt, lastActiveAt], index) => ({
    id: `cus_${(1042 + index * 37).toString(36)}`,
    name,
    email: `${name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, ".")}@${["gmail.com", "proton.me", "outlook.com", "icloud.com"][index % 4]}`,
    city,
    countryCode,
    memberships,
    totalPoints,
    level,
    status,
    joinedAt,
    lastActiveAt,
  }),
);

export const platformTotals = {
  businesses: 1184,
  customers: 214_530,
  pointsIssued30d: 12_400_000,
  redemptions30d: 48_920,
  transactionsToday: 18_204,
  uptime: 99.98,
  apiLatencyMs: 84,
};

export const mrrSeries: TimePoint[] = [
  { label: "Jan", value: 28_410 },
  { label: "Feb", value: 30_120 },
  { label: "Mar", value: 31_880 },
  { label: "Apr", value: 33_050 },
  { label: "May", value: 35_420 },
  { label: "Jun", value: 36_910 },
  { label: "Jul", value: 38_300 },
  { label: "Aug", value: 39_140 },
  { label: "Sep", value: 41_760 },
  { label: "Oct", value: 44_280 },
  { label: "Nov", value: 46_050 },
  { label: "Dec", value: 48_920 },
];

export const signupSeries: Record<"7d" | "30d" | "90d", TimePoint[]> = {
  "7d": [
    { label: "Thu", value: 9, secondary: 1_240 },
    { label: "Fri", value: 12, secondary: 1_510 },
    { label: "Sat", value: 4, secondary: 1_980 },
    { label: "Sun", value: 3, secondary: 1_720 },
    { label: "Mon", value: 14, secondary: 1_340 },
    { label: "Tue", value: 11, secondary: 1_420 },
    { label: "Wed", value: 8, secondary: 1_190 },
  ],
  "30d": Array.from({ length: 30 }, (_, i) => ({
    label: `${((i + 4) % 30) + 1}`,
    value: 5 + ((i * 7) % 11) + (i % 7 === 0 ? 4 : 0),
    secondary: 980 + ((i * 131) % 900),
  })),
  "90d": Array.from({ length: 13 }, (_, i) => ({
    label: `W${36 + i}`,
    value: 42 + ((i * 13) % 31) + i * 2,
    secondary: 7_400 + ((i * 977) % 2_600) + i * 180,
  })),
};

export const dailyTransactions: TimePoint[] = Array.from({ length: 14 }, (_, i) => {
  const date = new Date(Date.UTC(2026, 10, 20 + i, 12));
  const weekend = date.getUTCDay() === 0 || date.getUTCDay() === 6;
  return {
    label: `${date.getUTCDate()} ${date.getUTCMonth() === 10 ? "Nov" : "Dec"}`,
    value: Math.round((weekend ? 21_000 : 16_500) + ((i * 1_733) % 2_900)),
  };
});

export const platformEvents: PlatformEvent[] = [
  { id: "evt_01", type: "signup", title: "New business application", description: "Löyly Sauna Club (Helsinki) applied for the Professional plan.", actor: "Aino Virtanen", at: "2026-12-03T08:05:00+01:00" },
  { id: "evt_02", type: "redemption", title: "Redemption spike", description: "Green Bowl processed 1,240 redemptions in the last hour across 11 locations.", actor: "System", at: "2026-12-03T07:58:00+01:00" },
  { id: "evt_03", type: "subscription", title: "Plan upgraded", description: "Saltwater Poke upgraded from Starter to Professional.", actor: "Daan de Vries", at: "2026-12-03T07:12:00+01:00" },
  { id: "evt_04", type: "system", title: "Nightly points expiry completed", description: "184,302 points expired across 312 programs. No errors.", actor: "Scheduler", at: "2026-12-03T03:00:00+01:00" },
  { id: "evt_05", type: "signup", title: "New business application", description: "Tinta Stationery (Lisbon) applied for the Starter plan.", actor: "Inês Carvalho", at: "2026-12-02T16:42:00+01:00" },
  { id: "evt_06", type: "approval", title: "Business approved", description: "Cervecería Norte was approved and moved to onboarding.", actor: "Marek Šimko", at: "2026-12-02T11:20:00+01:00" },
  { id: "evt_07", type: "subscription", title: "Payment failed", description: "QuickWash Car Care — card declined. Account suspended after 3 retries.", actor: "Billing", at: "2026-12-02T09:00:00+01:00" },
  { id: "evt_08", type: "redemption", title: "Reward milestone", description: "Fjord Coffee Roasters passed 50,000 lifetime redemptions.", actor: "System", at: "2026-12-01T17:31:00+01:00" },
  { id: "evt_09", type: "approval", title: "Business approved", description: "Brotzeit Bäckerei was approved and moved to onboarding.", actor: "Marek Šimko", at: "2026-12-01T10:45:00+01:00" },
  { id: "evt_10", type: "system", title: "API latency elevated", description: "p95 latency reached 420 ms in eu-central for 6 minutes. Resolved automatically.", actor: "Monitoring", at: "2026-11-30T21:14:00+01:00" },
  { id: "evt_11", type: "subscription", title: "Subscription renewed", description: "Green Bowl renewed the Business plan (yearly).", actor: "Billing", at: "2026-11-30T00:05:00+01:00" },
  { id: "evt_12", type: "signup", title: "New business application", description: "Pasta Fresca Ottavio (Bologna) applied for the Starter plan.", actor: "Ottavio Russo", at: "2026-11-30T19:30:00+01:00" },
  { id: "evt_13", type: "approval", title: "Application rejected", description: "Crypto Café Riga — incomplete company registration documents.", actor: "Eva Marić", at: "2026-11-29T14:02:00+01:00" },
  { id: "evt_14", type: "redemption", title: "Campaign launched", description: "Maison Laurent started a double-points weekend across 4 bakeries.", actor: "Claire Laurent", at: "2026-11-28T08:00:00+01:00" },
];

export function buildSubscriptions(businesses: PlatformBusiness[]): Subscription[] {
  return businesses
    .filter((business) => business.status !== "pending" && business.status !== "rejected")
    .map((business, index) => {
      const yearly = index % 3 === 0;
      const prices = { starter: 19, professional: 49, business: 129 } as const;
      const status: Subscription["status"] =
        business.status === "suspended"
          ? index % 2 === 0
            ? "past_due"
            : "canceled"
          : business.status === "onboarding"
            ? "trialing"
            : "active";
      const renew = new Date("2026-12-03T00:00:00+01:00");
      renew.setDate(renew.getDate() + ((index * 9) % 28) + 1);
      return {
        id: `sub_${business.id.replace("biz_", "")}`,
        businessId: business.id,
        businessName: business.name,
        plan: business.plan,
        cycle: yearly ? "yearly" : "monthly",
        amount: yearly ? prices[business.plan] * 10 : prices[business.plan],
        status,
        startedAt: business.joinedAt,
        renewsAt: renew.toISOString(),
      };
    });
}
