import { Suspense } from "react";

import { RegisterForm } from "@/components/auth/register-form";
import { Skeleton } from "@/components/ui/skeleton";
import { getPublicPlans } from "@/lib/api/public";
import type { PlanId } from "@/lib/types";

export const metadata = { title: "Start your free trial" };

async function RegisterWithPlan({ searchParams }: { searchParams: PageProps<"/register">["searchParams"] }) {
  const [{ plan }, plans] = await Promise.all([searchParams, getPublicPlans()]);
  const initialPlan = plans.some((item) => item.id === plan) ? (plan as PlanId) : "professional";
  return <RegisterForm plans={plans} initialPlan={initialPlan} />;
}

function RegisterSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading">
      <div className="space-y-2">
        <Skeleton className="h-7 w-56" />
        <Skeleton className="h-4 w-72" />
      </div>
      {Array.from({ length: 4 }, (_, i) => (
        <Skeleton key={i} className="h-9 w-full" />
      ))}
      <Skeleton className="h-10 w-full" />
    </div>
  );
}

export default function RegisterPage(props: PageProps<"/register">) {
  return (
    <Suspense fallback={<RegisterSkeleton />}>
      <RegisterWithPlan searchParams={props.searchParams} />
    </Suspense>
  );
}
