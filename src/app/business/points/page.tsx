import { PointsSettingsForm } from "@/components/business/points-settings-form";
import { PageHeader } from "@/components/shared/page-header";
import { getPointsSettings } from "@/lib/api/business";

export const metadata = { title: "Points & XP" };

export default async function PointsPage() {
  const { settings, tiers } = await getPointsSettings();
  return (
    <>
      <PageHeader
        title="Points & XP"
        description="Define how members earn points and experience. Changes apply to new transactions only."
      />
      <PointsSettingsForm settings={settings} tiers={tiers} />
    </>
  );
}
