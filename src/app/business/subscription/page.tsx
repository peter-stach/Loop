import { SubscriptionView } from "@/components/business/subscription-view";
import { getSubscriptionDetails } from "@/lib/api/business";

export const metadata = { title: "Subscription" };

export default async function SubscriptionPage() {
  const details = await getSubscriptionDetails();
  return <SubscriptionView {...details} />;
}
