import { LocationsView } from "@/components/business/locations-view";
import { getLocations, getSubscriptionDetails } from "@/lib/api/business";

export const metadata = { title: "Locations" };

export default async function LocationsPage() {
  const [locations, { account, plans }] = await Promise.all([getLocations(), getSubscriptionDetails()]);
  const plan = plans.find((item) => item.id === account.plan);
  return <LocationsView initialLocations={locations} limit={plan?.limits.locations ?? null} />;
}
