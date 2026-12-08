import { Check } from "lucide-react";

import type { OnboardingStep } from "@/lib/types";
import { cn } from "@/lib/utils";

export function OnboardingMeter({ steps, className }: { steps: OnboardingStep[]; className?: string }) {
  const done = steps.filter((step) => step.done).length;
  if (done === steps.length) {
    return (
      <span className={cn("inline-flex items-center gap-1.5 text-xs text-muted-foreground", className)}>
        <Check className="size-3.5 text-success" aria-hidden="true" />
        Complete
      </span>
    );
  }
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="flex gap-0.5" aria-hidden="true">
        {steps.map((step) => (
          <span key={step.id} className={cn("h-1.5 w-3.5 rounded-full", step.done ? "bg-brand" : "bg-muted")} />
        ))}
      </div>
      <span className="text-xs text-muted-foreground tabular">
        {done}/{steps.length}
        <span className="sr-only"> onboarding steps completed</span>
      </span>
    </div>
  );
}

export function OnboardingChecklist({ steps }: { steps: OnboardingStep[] }) {
  const nextIndex = steps.findIndex((step) => !step.done);
  return (
    <ol className="space-y-0.5">
      {steps.map((step, index) => (
        <li key={step.id} className="flex items-center gap-3 py-1.5 text-[13px]">
          <span
            className={cn(
              "flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-medium",
              step.done && "border-brand bg-brand text-brand-foreground",
              index === nextIndex && "border-foreground/40 text-foreground",
              !step.done && index !== nextIndex && "text-muted-foreground",
            )}
          >
            {step.done ? <Check className="size-3" strokeWidth={3} /> : index + 1}
          </span>
          <span className={cn(step.done ? "text-foreground" : index === nextIndex ? "font-medium" : "text-muted-foreground")}>
            {step.label}
          </span>
          {index === nextIndex ? <span className="ml-auto text-xs text-muted-foreground">Next step</span> : null}
        </li>
      ))}
    </ol>
  );
}
