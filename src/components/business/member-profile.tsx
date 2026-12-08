"use client";

import { useState } from "react";
import { Ban, Copy, Mail, MoreHorizontal, ReceiptText, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { AdjustPointsDialog } from "@/components/business/adjust-points-dialog";
import { TierBadge } from "@/components/business/tier-badge";
import { TransactionsTable } from "@/components/business/transactions-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { KeyValueList } from "@/components/shared/key-value";
import { PageHeader } from "@/components/shared/page-header";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { Stat, StatGrid } from "@/components/shared/stat";
import { EmptyState } from "@/components/shared/states";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { formatCurrency, formatDate, formatNumber, REFERENCE_NOW } from "@/lib/format";
import type { Location, Member, Tier, Transaction } from "@/lib/types";

export function MemberProfile({
  member,
  tiers,
  locations,
  transactions: initialTransactions,
}: {
  member: Member;
  tiers: Tier[];
  locations: Location[];
  transactions: Transaction[];
}) {
  const [points, setPoints] = useState(member.points);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [blocked, setBlocked] = useState(false);
  const [blockOpen, setBlockOpen] = useState(false);

  const sortedTiers = [...tiers].sort((a, b) => a.minXp - b.minXp);
  const currentTier = sortedTiers.find((tier) => tier.id === member.tierId) ?? sortedTiers[0];
  const nextTier = sortedTiers.find((tier) => tier.minXp > member.xp);
  const progress = nextTier
    ? ((member.xp - currentTier.minXp) / (nextTier.minXp - currentTier.minXp)) * 100
    : 100;
  const homeLocation = locations.find((location) => location.id === member.homeLocationId);

  const adjust = (delta: number, reason: string) => {
    setPoints((current) => current + delta);
    setTransactions((current) => [
      {
        id: `txn_${Date.now().toString(36).toUpperCase()}`,
        at: new Date(Math.max(Date.now(), REFERENCE_NOW.getTime())).toISOString(),
        memberId: member.id,
        memberName: member.name,
        type: "adjustment",
        locationId: member.homeLocationId,
        amount: null,
        points: delta,
        description: reason,
      },
      ...current,
    ]);
    toast.success(`${delta > 0 ? "Added" : "Removed"} ${formatNumber(Math.abs(delta))} points`, { description: reason });
  };

  return (
    <>
      <PageHeader
        back={{ href: "/business/customers", label: "Customers" }}
        title={
          <span className="flex items-center gap-3">
            <PersonAvatar name={member.name} size="lg" />
            <span>
              {member.name}
              <span className="mt-0.5 flex items-center gap-2 text-[13px] font-normal tracking-normal text-muted-foreground">
                <TierBadge tiers={tiers} tierId={member.tierId} />
                <span aria-hidden="true">·</span>
                Member since {formatDate(member.joinedAt)}
                {blocked ? <StatusBadge tone="danger">Blocked</StatusBadge> : null}
              </span>
            </span>
          </span>
        }
        actions={
          <>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" aria-label="More actions">
                  <MoreHorizontal />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem
                  onSelect={() => {
                    void navigator.clipboard?.writeText(member.id);
                    toast.success("Member ID copied", { description: member.id });
                  }}
                >
                  <Copy />
                  Copy member ID
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href={`mailto:${member.email}`}>
                    <Mail />
                    Send email
                  </a>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {blocked ? (
                  <DropdownMenuItem
                    onSelect={() => {
                      setBlocked(false);
                      toast.success(`${member.name} unblocked`);
                    }}
                  >
                    <ShieldCheck />
                    Unblock member
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem variant="destructive" onSelect={() => setBlockOpen(true)}>
                    <Ban />
                    Block member
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <AdjustPointsDialog balance={points} onAdjust={adjust} disabled={blocked} />
          </>
        }
      />

      <StatGrid className="mb-6">
        <Stat label="Points balance" value={formatNumber(points)} hint={`≈ ${Math.floor(points / 180)} free cappuccino${Math.floor(points / 180) === 1 ? "" : "s"}`} />
        <Stat label="Lifetime points" value={formatNumber(member.lifetimePoints)} />
        <Stat label="Visits" value={formatNumber(member.visits)} hint={`Last visit ${formatDate(member.lastVisitAt)}`} />
        <Stat label="Total spend" value={formatCurrency(member.totalSpend)} hint={`Avg. basket ${formatCurrency(member.totalSpend / member.visits, { precise: true })}`} />
      </StatGrid>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-2 lg:self-start">
          <PanelHeader title="Transaction history" description={`${transactions.length} transactions`} />
          {transactions.length === 0 ? (
            <EmptyState icon={ReceiptText} title="No transactions yet" description="Purchases and redemptions will appear here." className="border-t" />
          ) : (
            <div className="border-t">
              <TransactionsTable transactions={transactions} locations={locations} showMember={false} />
            </div>
          )}
        </Panel>
        <div className="space-y-6 lg:self-start">
          <Panel>
            <PanelHeader title="Tier progress" />
            <PanelBody className="space-y-3">
              <div className="flex items-baseline justify-between text-[13px]">
                <span className="font-medium">{currentTier.name}</span>
                <span className="text-muted-foreground tabular">{formatNumber(member.xp)} XP</span>
              </div>
              <Progress value={progress} className="h-1.5" indicatorClassName="bg-brand" aria-label="Progress to next tier" />
              <p className="text-xs text-muted-foreground">
                {nextTier
                  ? `${formatNumber(nextTier.minXp - member.xp)} XP to ${nextTier.name} (${nextTier.multiplier}× points)`
                  : "Highest tier reached — earning at the best rate."}
              </p>
            </PanelBody>
          </Panel>
          <Panel>
            <PanelHeader title="Details" />
            <PanelBody className="pt-0">
              <KeyValueList
                items={[
                  { label: "Email", value: member.email },
                  { label: "Phone", value: member.phone },
                  { label: "Birthday", value: formatDate(`${member.birthday}T12:00:00Z`, "short") },
                  { label: "Home location", value: homeLocation?.name ?? "—" },
                  { label: "Marketing", value: member.marketingConsent ? "Opted in" : "Opted out" },
                  { label: "Member ID", value: <span className="font-mono text-xs">{member.id}</span> },
                ]}
              />
            </PanelBody>
          </Panel>
        </div>
      </div>

      <ConfirmDialog
        open={blockOpen}
        onOpenChange={setBlockOpen}
        title={`Block ${member.name}?`}
        description="Blocked members can’t earn or redeem points at any location. You can unblock them at any time."
        confirmLabel="Block member"
        destructive
        onConfirm={() => {
          setBlocked(true);
          toast(`${member.name} blocked`);
        }}
      />
    </>
  );
}
