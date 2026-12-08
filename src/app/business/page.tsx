import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { RecordPurchaseDialog } from "@/components/business/record-purchase-dialog";
import { tierDotClass } from "@/components/business/tier-badge";
import { TransactionListItem } from "@/components/business/transaction-row";
import { VisitsPanel } from "@/components/business/visits-panel";
import { DistributionBar } from "@/components/charts/distribution-bar";
import { PageHeader } from "@/components/shared/page-header";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { MetricStat, StatGrid } from "@/components/shared/stat";
import { Button } from "@/components/ui/button";
import { getBusinessAccount, getBusinessOverview, getMembers, getPointsSettings } from "@/lib/api/business";
import { formatNumber } from "@/lib/format";

export const metadata = { title: "Overview" };

export default async function BusinessOverviewPage() {
  const [account, { overview, rewards, tiers, locations, recentTransactions }, { members }, { settings }] =
    await Promise.all([getBusinessAccount(), getBusinessOverview(), getMembers(), getPointsSettings()]);
  const maxRedemptions = Math.max(...overview.topRewards.map((item) => item.redemptions));

  return (
    <>
      <PageHeader
        title={`Good morning, ${account.owner.firstName}`}
        description="Here’s how Morgenrot Friends performed over the last 30 days."
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/business/transactions">All transactions</Link>
            </Button>
            <RecordPurchaseDialog
              members={members.map(({ id, name }) => ({ id, name }))}
              locations={locations.map(({ id, name }) => ({ id, name }))}
              pointsPerEuro={settings.pointsPerEuro}
            />
          </>
        }
      />

      <StatGrid className="mb-6">
        {overview.metrics.map((metric) => (
          <MetricStat key={metric.label} metric={metric} />
        ))}
      </StatGrid>

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <VisitsPanel data={overview.visits} className="lg:col-span-2" />
        <Panel>
          <PanelHeader title="Members by tier" description={`${formatNumber(overview.tierDistribution.reduce((s, t) => s + t.count, 0))} active members`} />
          <PanelBody>
            <DistributionBar
              segments={overview.tierDistribution.map((item) => ({
                label: tiers.find((tier) => tier.id === item.tierId)?.name ?? item.tierId,
                value: item.count,
                colorClassName: tierDotClass(tiers, item.tierId),
              }))}
            />
            <div className="mt-5 border-t pt-4">
              <Button variant="ghost" size="sm" className="-ml-2 text-muted-foreground" asChild>
                <Link href="/business/program">
                  Edit tiers
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </PanelBody>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <PanelHeader
            title="Recent transactions"
            action={
              <Button variant="ghost" size="sm" asChild>
                <Link href="/business/transactions">
                  View all
                  <ArrowRight />
                </Link>
              </Button>
            }
          />
          <ul className="divide-y border-t">
            {recentTransactions.map((transaction) => (
              <TransactionListItem
                key={transaction.id}
                transaction={transaction}
                locationName={locations.find((location) => location.id === transaction.locationId)?.name}
              />
            ))}
          </ul>
        </Panel>
        <Panel>
          <PanelHeader title="Top rewards" description="Redemptions · last 30 days" />
          <PanelBody>
            <ul className="space-y-4">
              {overview.topRewards.map((item) => {
                const reward = rewards.find((candidate) => candidate.id === item.rewardId);
                return (
                  <li key={item.rewardId}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-3 text-[13px]">
                      <span className="truncate">{reward?.name}</span>
                      <span className="tabular text-muted-foreground">{item.redemptions}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-chart-1" style={{ width: `${(item.redemptions / maxRedemptions) * 100}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </PanelBody>
        </Panel>
      </div>
    </>
  );
}
