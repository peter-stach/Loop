import { MembersView } from "@/components/business/members-view";
import { PageHeader } from "@/components/shared/page-header";
import { getMembers } from "@/lib/api/business";

export const metadata = { title: "Customers" };

export default async function BusinessCustomersPage() {
  const { members, tiers, locations } = await getMembers();
  return (
    <>
      <PageHeader
        title="Customers"
        description="Everyone enrolled in Morgenrot Friends. Select a customer to see their full history."
      />
      <MembersView members={members} tiers={tiers} locations={locations} />
    </>
  );
}
