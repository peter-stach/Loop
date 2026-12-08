import { BusinessesView } from "@/components/admin/businesses-view";
import { PageHeader } from "@/components/shared/page-header";
import { getPlatformBusinesses } from "@/lib/api/admin";

export const metadata = { title: "Businesses" };

export default async function AdminBusinessesPage() {
  const businesses = await getPlatformBusinesses();
  return (
    <>
      <PageHeader
        title="Businesses"
        description="Every company registered on LOOP — status, plan and onboarding progress at a glance."
      />
      <BusinessesView initialBusinesses={businesses} />
    </>
  );
}
