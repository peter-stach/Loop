import { CustomersView } from "@/components/admin/customers-view";
import { PageHeader } from "@/components/shared/page-header";
import { Stat, StatGrid } from "@/components/shared/stat";
import { getPlatformCustomers } from "@/lib/api/admin";
import { formatNumber } from "@/lib/format";

export const metadata = { title: "Customers" };

export default async function AdminCustomersPage() {
  const customers = await getPlatformCustomers();
  return (
    <>
      <PageHeader
        title="Customers"
        description="End customers collecting points across all LOOP programs."
      />
      <StatGrid className="mb-6">
        <Stat label="Registered customers" value={formatNumber(214_530)} change={5.8} />
        <Stat label="Active · 30 days" value={formatNumber(168_204)} change={3.1} hint="78.4% of registered" />
        <Stat label="New this month" value={formatNumber(9_812)} change={11.2} />
        <Stat label="Avg. memberships" value="1.8" hint="Programs per customer" />
      </StatGrid>
      <CustomersView customers={customers} />
    </>
  );
}
