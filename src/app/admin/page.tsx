import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { ActivityFeed } from "@/components/admin/activity-feed";
import { MrrPanel } from "@/components/admin/mrr-panel";
import { SignupsPanel } from "@/components/admin/signups-panel";
import { DistributionBar } from "@/components/charts/distribution-bar";
import { PageHeader } from "@/components/shared/page-header";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { Stat, StatGrid } from "@/components/shared/stat";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { getPlatformOverview } from "@/lib/api/admin";
import { formatCompact, formatCurrency, formatDate, formatNumber, formatRelative, REFERENCE_NOW } from "@/lib/format";
import { planLabels } from "@/lib/labels";

export const metadata = { title: "Overview" };

export default async function AdminOverviewPage() {
  const { totals, mrr, signups, businesses, events } = await getPlatformOverview();
  const pending = businesses.filter((business) => business.status === "pending");
  const suspended = businesses.filter((business) => business.status === "suspended");
  const latestMrr = mrr.at(-1)?.value ?? 0;
  const previousMrr = mrr.at(-2)?.value ?? latestMrr;
  const planCounts = { starter: 512, professional: 498, business: 174 };

  return (
    <>
      <PageHeader
        title="Platform overview"
        description={`${formatDate(REFERENCE_NOW.toISOString(), "long")} · All regions`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/admin/activity">View activity</Link>
            </Button>
            <Button asChild>
              <Link href="/admin/approvals">
                <ShieldCheck />
                Review approvals
                {pending.length ? <span className="ml-0.5 rounded bg-primary-foreground/15 px-1.5 text-xs tabular">{pending.length}</span> : null}
              </Link>
            </Button>
          </>
        }
      />

      <StatGrid className="mb-6">
        <Stat
          label="MRR"
          value={formatCurrency(latestMrr)}
          change={((latestMrr - previousMrr) / previousMrr) * 100}
          hint={`ARR ${formatCurrency(latestMrr * 12)}`}
        />
        <Stat label="Active businesses" value={formatNumber(totals.businesses)} change={3.4} hint="+39 this month" />
        <Stat label="Registered customers" value={formatNumber(totals.customers)} change={5.8} hint="Across all programs" />
        <Stat label="Points issued · 30d" value={formatCompact(totals.pointsIssued30d)} change={9.1} hint={`${formatNumber(totals.redemptions30d)} redemptions`} />
      </StatGrid>

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <MrrPanel data={mrr} className="lg:col-span-2" />
        <Panel>
          <PanelHeader
            title="Needs attention"
            description={`${pending.length + suspended.length} items`}
          />
          <ul className="divide-y border-t">
            {pending.map((business) => (
              <li key={business.id}>
                <Link href="/admin/approvals" className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-surface">
                  <PersonAvatar name={business.name} size="sm" square />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-medium">{business.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {planLabels[business.plan]} · {business.city} · {formatRelative(business.submittedAt ?? business.joinedAt)}
                    </p>
                  </div>
                  <StatusBadge tone="warning">Review</StatusBadge>
                </Link>
              </li>
            ))}
            {suspended.map((business) => (
              <li key={business.id}>
                <Link href="/admin/subscriptions" className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-surface">
                  <PersonAvatar name={business.name} size="sm" square />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-medium">{business.name}</p>
                    <p className="truncate text-xs text-muted-foreground">Payment failed · {business.city}</p>
                  </div>
                  <StatusBadge tone="danger">Billing</StatusBadge>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <SignupsPanel data={signups} className="lg:col-span-2" />
        <Panel>
          <PanelHeader title="Plan distribution" description={`${formatNumber(totals.businesses)} paying businesses`} />
          <PanelBody>
            <DistributionBar
              segments={[
                { label: "Starter", value: planCounts.starter, colorClassName: "bg-chart-3" },
                { label: "Professional", value: planCounts.professional, colorClassName: "bg-chart-1" },
                { label: "Business", value: planCounts.business, colorClassName: "bg-chart-2" },
              ]}
            />
            <p className="mt-5 border-t pt-4 text-[13px] text-muted-foreground">
              Professional generates{" "}
              <span className="font-medium text-foreground">{formatCurrency(planCounts.professional * 49)}</span> of MRR —
              the largest share of revenue.
            </p>
          </PanelBody>
        </Panel>
      </div>

      <Panel>
        <PanelHeader
          title="Recent activity"
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/activity">
                View all
                <ArrowRight />
              </Link>
            </Button>
          }
        />
        <PanelBody className="pt-2">
          <ActivityFeed events={events} />
        </PanelBody>
      </Panel>
    </>
  );
}
