import { CheckCircle2 } from "lucide-react";

import { ActivityLog } from "@/components/admin/activity-log";
import { TransactionsPanel } from "@/components/admin/transactions-panel";
import { PageHeader } from "@/components/shared/page-header";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { Stat, StatGrid } from "@/components/shared/stat";
import { getPlatformActivity } from "@/lib/api/admin";
import { formatNumber } from "@/lib/format";

export const metadata = { title: "Activity" };

const services = [
  { name: "Points API", status: "Operational" },
  { name: "Customer app", status: "Operational" },
  { name: "Business portal", status: "Operational" },
  { name: "Webhooks", status: "Operational" },
  { name: "Nightly jobs", status: "Operational" },
];

export default async function AdminActivityPage() {
  const { events, totals, dailyTransactions } = await getPlatformActivity();
  return (
    <>
      <PageHeader title="Platform activity" description="Usage statistics, system health and an audit trail of platform events." />

      <StatGrid className="mb-6">
        <Stat label="Transactions today" value={formatNumber(totals.transactionsToday)} change={4.6} />
        <Stat label="Redemptions · 30d" value={formatNumber(totals.redemptions30d)} change={7.9} />
        <Stat label="Uptime · 30d" value={`${totals.uptime}%`} hint="SLA target 99.9%" />
        <Stat label="API latency p50" value={`${totals.apiLatencyMs} ms`} hint="eu-central-1" />
      </StatGrid>

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <TransactionsPanel data={dailyTransactions} className="lg:col-span-2" />
        <Panel>
          <PanelHeader title="System status" description="All systems operational" />
          <PanelBody className="pt-0">
            <ul className="divide-y">
              {services.map((service) => (
                <li key={service.name} className="flex items-center justify-between py-2.5 text-[13px]">
                  <span>{service.name}</span>
                  <span className="inline-flex items-center gap-1.5 text-success">
                    <CheckCircle2 className="size-3.5" />
                    {service.status}
                  </span>
                </li>
              ))}
            </ul>
          </PanelBody>
        </Panel>
      </div>

      <h2 className="mb-3 text-sm font-medium">Event log</h2>
      <ActivityLog events={events} />
    </>
  );
}
