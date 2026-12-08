import { ProgramEditor } from "@/components/business/program-editor";
import { PageHeader } from "@/components/shared/page-header";
import { getBusinessAccount, getLoyaltyProgram } from "@/lib/api/business";

export const metadata = { title: "Program & tiers" };

export default async function ProgramPage() {
  const [{ program, cardColors }, account] = await Promise.all([getLoyaltyProgram(), getBusinessAccount()]);
  return (
    <>
      <PageHeader
        title="Program & tiers"
        description="Name your program, design the membership card and define the tiers customers progress through."
      />
      <ProgramEditor program={program} businessName={account.name} colors={cardColors} />
    </>
  );
}
