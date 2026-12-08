import { SubscriptionsView } from "@/components/admin/subscriptions-view";
import { PageHeader } from "@/components/shared/page-header";
import { Panel } from "@/components/shared/panel";
import { Stat, StatGrid } from "@/components/shared/stat";
import { getSubscriptions } from "@/lib/api/admin";
import { formatCurrency, formatNumber } from "@/lib/format";

export const metadata = { title: "Subscriptions" };

const planTotals = {
  starter: { subscribers: 512, change: 2.1 },
  professional: { subscribers: 498, change: 6.8 },
  business: { subscribers: 174, change: 9.4 },
} as const;

export default async function AdminSubscriptionsPage() {
  const { subscriptions, plans } = await getSubscriptions();
  const mrr = plans.reduce((sum, plan) => sum + planTotals[plan.id].subscribers * plan.priceMonthly, 0);
  const subscribers = Object.values(planTotals).reduce((sum, plan) => sum + plan.subscribers, 0);

  return (
    <>
      <PageHeader title="Subscriptions" description="Recurring revenue, plan mix and billing health across all businesses." />

      <StatGrid className="mb-6">
        <Stat label="MRR" value={formatCurrency(mrr)} change={6.2} />
        <Stat label="ARR" value={formatCurrency(mrr * 12)} change={6.2} />
        <Stat label="ARPA" value={formatCurrency(mrr / subscribers, { precise: true })} hint="Average revenue per account" />
        <Stat label="Net churn · 30d" value="1.8%" change={-0.4} hint="Down from 2.2% last month" />
      </StatGrid>

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => {
          const totals = planTotals[plan.id];
          const planMrr = totals.subscribers * plan.priceMonthly;
          return (
            <Panel key={plan.id} className="p-5">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-medium">{plan.name}</p>
                <p className="text-xs text-muted-foreground tabular">{formatCurrency(plan.priceMonthly)}/mo</p>
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight tabular">{formatNumber(totals.subscribers)}</p>
              <p className="text-[13px] text-muted-foreground">subscribers · +{totals.change}% this month</p>
              <div className="mt-4 h-1 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-brand" style={{ width: `${(planMrr / mrr) * 100}%` }} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground tabular">
                {formatCurrency(planMrr)} MRR · {((planMrr / mrr) * 100).toFixed(0)}% of total
              </p>
            </Panel>
          );
        })}
      </div>

      <SubscriptionsView initialSubscriptions={subscriptions} />
    </>
  );
}
