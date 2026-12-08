"use client";

import { createContext, useContext, useState } from "react";

import { REFERENCE_NOW } from "@/lib/format";
import type {
  CustomerActivity,
  CustomerProfile,
  CustomerReward,
  DiscoverBusiness,
  LoopLevel,
  Membership,
  Redemption,
} from "@/lib/types";

export interface CustomerWallet {
  profile: CustomerProfile;
  levels: LoopLevel[];
  memberships: Membership[];
  rewards: CustomerReward[];
  redemptions: Redemption[];
  activity: CustomerActivity[];
  discover: DiscoverBusiness[];
}

interface CustomerStore extends CustomerWallet {
  totalPoints: number;
  level: { current: LoopLevel; next: LoopLevel | null; progress: number; remaining: number };
  redeem: (rewardId: string) => Redemption | null;
  markUsed: (redemptionId: string) => void;
  join: (businessId: string) => Membership | null;
  updateProfile: (profile: CustomerProfile) => void;
}

const CustomerStoreContext = createContext<CustomerStore | null>(null);

function nowIso() {
  return new Date(Math.max(Date.now(), REFERENCE_NOW.getTime())).toISOString();
}

function redemptionCode(businessName: string) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const suffix = Array.from({ length: 4 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
  return `${businessName.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase()}-${suffix}`;
}

/** Client-side wallet state shared by every customer page. Mutations are local until the API exists. */
export function CustomerStoreProvider({ initial, children }: { initial: CustomerWallet; children: React.ReactNode }) {
  const [wallet, setWallet] = useState(initial);

  const totalPoints = wallet.memberships.reduce((sum, membership) => sum + membership.points, 0);
  const levels = [...wallet.levels].sort((a, b) => a.minXp - b.minXp);
  const current = [...levels].reverse().find((level) => wallet.profile.xp >= level.minXp) ?? levels[0];
  const next = levels.find((level) => level.minXp > wallet.profile.xp) ?? null;
  const level = {
    current,
    next,
    progress: next ? ((wallet.profile.xp - current.minXp) / (next.minXp - current.minXp)) * 100 : 100,
    remaining: next ? next.minXp - wallet.profile.xp : 0,
  };

  const redeem = (rewardId: string) => {
    const reward = wallet.rewards.find((item) => item.id === rewardId);
    const membership = wallet.memberships.find((item) => item.businessId === reward?.businessId);
    if (!reward || !membership || membership.points < reward.pointsCost) return null;
    const at = nowIso();
    const redemption: Redemption = {
      id: `rd_${Date.now()}`,
      rewardName: reward.name,
      businessName: reward.businessName,
      pointsCost: reward.pointsCost,
      code: redemptionCode(reward.businessName),
      at,
      status: "ready",
    };
    setWallet((state) => ({
      ...state,
      memberships: state.memberships.map((item) =>
        item.id === membership.id ? { ...item, points: item.points - reward.pointsCost } : item,
      ),
      redemptions: [redemption, ...state.redemptions],
      activity: [
        {
          id: `ca_${Date.now()}`,
          businessId: reward.businessId,
          businessName: reward.businessName,
          type: "redeem",
          description: reward.name,
          points: -reward.pointsCost,
          amount: null,
          at,
        },
        ...state.activity,
      ],
    }));
    return redemption;
  };

  const markUsed = (redemptionId: string) =>
    setWallet((state) => ({
      ...state,
      redemptions: state.redemptions.map((item) => (item.id === redemptionId ? { ...item, status: "used" } : item)),
    }));

  const join = (businessId: string) => {
    const business = wallet.discover.find((item) => item.id === businessId);
    if (!business) return null;
    const at = nowIso();
    const membership: Membership = {
      id: `ms_${business.id}`,
      businessId: business.id,
      businessName: business.name,
      category: business.category,
      city: business.city,
      cardColor: business.cardColor,
      cardNumber: `9${String(Date.now()).slice(-11).replace(/(\d{3})(\d{4})(\d{4})/, "$1 $2 $3")}`,
      tier: "Member",
      points: business.welcomeBonus,
      joinedAt: at,
    };
    setWallet((state) => ({
      ...state,
      memberships: [...state.memberships, membership],
      discover: state.discover.filter((item) => item.id !== businessId),
      activity: [
        {
          id: `ca_${Date.now()}`,
          businessId: business.id,
          businessName: business.name,
          type: "bonus",
          description: "Welcome bonus",
          points: business.welcomeBonus,
          amount: null,
          at,
        },
        ...state.activity,
      ],
    }));
    return membership;
  };

  const updateProfile = (profile: CustomerProfile) => setWallet((state) => ({ ...state, profile }));

  return (
    <CustomerStoreContext.Provider value={{ ...wallet, totalPoints, level, redeem, markUsed, join, updateProfile }}>
      {children}
    </CustomerStoreContext.Provider>
  );
}

export function useCustomerStore() {
  const store = useContext(CustomerStoreContext);
  if (!store) throw new Error("useCustomerStore must be used inside CustomerStoreProvider");
  return store;
}
