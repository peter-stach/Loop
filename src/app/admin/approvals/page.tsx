import { ApprovalsView } from "@/components/admin/approvals-view";
import { PageHeader } from "@/components/shared/page-header";
import { getPlatformBusinesses } from "@/lib/api/admin";

export const metadata = { title: "Approvals" };

export default async function AdminApprovalsPage() {
  const businesses = await getPlatformBusinesses();
  return (
    <>
      <PageHeader
        title="Approvals & onboarding"
        description="Verify new applications, then guide approved businesses to their first transaction."
      />
      <ApprovalsView initialBusinesses={businesses} />
    </>
  );
}
