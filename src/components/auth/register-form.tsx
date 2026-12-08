"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

import { Field } from "@/components/shared/field";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatCurrency } from "@/lib/format";
import type { Plan, PlanId } from "@/lib/types";
import { cn, sleep } from "@/lib/utils";

const countries = ["Austria", "Belgium", "Croatia", "Czechia", "Denmark", "Finland", "France", "Germany", "Hungary", "Ireland", "Italy", "Netherlands", "Norway", "Poland", "Portugal", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland"];
const categories = ["Café or bakery", "Restaurant or bar", "Retail shop", "Fitness or wellness", "Beauty or barber", "Other services"];

type Values = { business: string; name: string; email: string; country: string; category: string; plan: PlanId; terms: boolean };

export function RegisterForm({ plans, initialPlan }: { plans: Plan[]; initialPlan: PlanId }) {
  const [values, setValues] = useState<Values>({
    business: "",
    name: "",
    email: "",
    country: "",
    category: "",
    plan: initialPlan,
    terms: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const set = <K extends keyof Values>(key: K, value: Values[K]) => setValues((current) => ({ ...current, [key]: value }));

  const errors: Partial<Record<keyof Values, string>> = {
    business: values.business.trim().length >= 2 ? undefined : "Enter your business name",
    name: values.name.trim().includes(" ") ? undefined : "Enter your first and last name",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ? undefined : "Enter a valid work email",
    country: values.country ? undefined : "Select a country",
    category: values.category ? undefined : "Select a business type",
    terms: values.terms ? undefined : "Please accept the terms to continue",
  };
  const show = (key: keyof Values) => (submitted ? errors[key] : undefined);

  if (state === "done") {
    const plan = plans.find((item) => item.id === values.plan);
    return (
      <div className="text-center">
        <CheckCircle2 className="mx-auto size-10 text-success" />
        <h1 className="mt-5 text-2xl font-semibold tracking-tight">Application received</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks, {values.name.split(" ")[0]}. We’re verifying {values.business} — usually within one business day. We’ll email{" "}
          <span className="font-medium text-foreground">{values.email}</span> as soon as your {plan?.name} trial is ready.
        </p>
        <div className="mt-8 grid gap-2">
          <Button size="lg" className="h-10" asChild>
            <Link href="/business">Explore the business demo meanwhile</Link>
          </Button>
          <Button size="lg" variant="ghost" className="h-10" asChild>
            <Link href="/">Back to website</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="space-y-6"
      onSubmit={async (event) => {
        event.preventDefault();
        setSubmitted(true);
        if (Object.values(errors).some(Boolean)) return;
        setState("loading");
        await sleep(900);
        setState("done");
      }}
    >
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Start your free trial</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">14 days free on any plan. No credit card required.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="reg-business" label="Business name" error={show("business")} className="sm:col-span-2">
          <Input id="reg-business" value={values.business} onChange={(e) => set("business", e.target.value)} className="h-9" autoComplete="organization" aria-invalid={!!show("business")} />
        </Field>
        <Field id="reg-name" label="Your name" error={show("name")}>
          <Input id="reg-name" value={values.name} onChange={(e) => set("name", e.target.value)} className="h-9" autoComplete="name" aria-invalid={!!show("name")} />
        </Field>
        <Field id="reg-email" label="Work email" error={show("email")}>
          <Input id="reg-email" type="email" value={values.email} onChange={(e) => set("email", e.target.value)} className="h-9" autoComplete="email" aria-invalid={!!show("email")} />
        </Field>
        <Field id="reg-country" label="Country" error={show("country")}>
          <Select value={values.country} onValueChange={(value) => set("country", value)}>
            <SelectTrigger id="reg-country" className="h-9 w-full" aria-invalid={!!show("country")}>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field id="reg-category" label="Business type" error={show("category")}>
          <Select value={values.category} onValueChange={(value) => set("category", value)}>
            <SelectTrigger id="reg-category" className="h-9 w-full" aria-invalid={!!show("category")}>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2 text-[13px] font-medium">Plan</legend>
        <div role="radiogroup" className="grid grid-cols-3 gap-2">
          {plans.map((plan) => {
            const selected = values.plan === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => set("plan", plan.id)}
                className={cn(
                  "rounded-lg border px-3 py-2.5 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected ? "border-foreground/70 bg-surface" : "hover:bg-surface",
                )}
              >
                <span className="block text-[13px] font-medium">{plan.name}</span>
                <span className="block text-xs text-muted-foreground tabular">{formatCurrency(plan.priceMonthly)}/mo</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="space-y-1.5">
        <div className="flex items-start gap-2.5">
          <Checkbox id="reg-terms" checked={values.terms} onCheckedChange={(checked) => set("terms", checked === true)} aria-invalid={!!show("terms")} className="mt-0.5" />
          <Label htmlFor="reg-terms" className="text-[13px] leading-snug font-normal text-muted-foreground">
            I agree to the{" "}
            <Link href="/legal#terms" className="text-foreground underline-offset-2 hover:underline">
              terms of service
            </Link>{" "}
            and{" "}
            <Link href="/legal#privacy" className="text-foreground underline-offset-2 hover:underline">
              privacy policy
            </Link>
            .
          </Label>
        </div>
        {show("terms") ? <p className="text-xs text-destructive">{show("terms")}</p> : null}
      </div>

      <Button type="submit" size="lg" className="h-10 w-full" disabled={state === "loading"}>
        {state === "loading" ? <Loader2 className="animate-spin" /> : null}
        {state === "loading" ? "Creating your account…" : "Create account"}
      </Button>

      <p className="text-center text-[13px] text-muted-foreground">
        Already using LOOP?{" "}
        <Link href="/login" className="font-medium text-foreground hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
