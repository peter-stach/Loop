"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Field } from "@/components/shared/field";
import { environments, type Environment } from "@/components/shell/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sleep } from "@/lib/utils";
import { cn } from "@/lib/utils";

const demoAccounts: Record<Environment, string> = {
  business: "jana@morgenrot.at",
  customer: "lena.horvath@gmail.com",
  admin: "marek@loop.eu",
};

const order: Environment[] = ["business", "customer", "admin"];

export function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState<Environment>("business");
  const [email, setEmail] = useState(demoAccounts.business);
  const [password, setPassword] = useState("demo-password");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? undefined : "Enter a valid email address";
  const passwordError = password.length >= 6 ? undefined : "At least 6 characters";

  const selectRole = (next: Environment) => {
    setRole(next);
    setEmail(demoAccounts[next]);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (emailError || passwordError) return;
    setLoading(true);
    // Demo only: there is no authentication yet — we simply open the chosen environment.
    await sleep(600);
    router.push(environments[role].href);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Sign in to LOOP</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          This is a demo — choose an environment and any credentials will work.
        </p>
      </div>

      <fieldset>
        <legend className="mb-2 text-[13px] font-medium">Demo environment</legend>
        <div role="radiogroup" className="grid gap-2">
          {order.map((key) => {
            const environment = environments[key];
            const selected = role === key;
            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => selectRole(key)}
                className={cn(
                  "flex items-center gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected ? "border-foreground/70 bg-surface" : "hover:bg-surface",
                )}
              >
                <span className={cn("flex size-8 items-center justify-center rounded-md border bg-background", selected && "text-brand")}>
                  <environment.icon className="size-4" />
                </span>
                <span className="flex-1">
                  <span className="block text-[13px] font-medium">{environment.label}</span>
                  <span className="block text-xs text-muted-foreground">
                    {key === "admin" ? "Platform administration" : key === "business" ? "Kaffee Morgenrot · Professional" : "Lena Horváth · Gold member"}
                  </span>
                </span>
                <span
                  className={cn(
                    "flex size-4 items-center justify-center rounded-full border",
                    selected && "border-foreground",
                  )}
                  aria-hidden="true"
                >
                  {selected ? <span className="size-2 rounded-full bg-foreground" /> : null}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="space-y-4">
        <Field id="login-email" label="Email" error={submitted ? emailError : undefined}>
          <Input id="login-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-9" aria-invalid={submitted && !!emailError} />
        </Field>
        <Field id="login-password" label="Password" error={submitted ? passwordError : undefined}>
          <Input id="login-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-9" aria-invalid={submitted && !!passwordError} />
        </Field>
        <div className="flex justify-end">
          <button
            type="button"
            className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            onClick={() => toast("Password reset is disabled in the demo")}
          >
            Forgot password?
          </button>
        </div>
      </div>

      <Button type="submit" size="lg" className="h-10 w-full" disabled={loading}>
        {loading ? <Loader2 className="animate-spin" /> : null}
        {loading ? "Signing in…" : `Continue to ${environments[role].label}`}
      </Button>

      <p className="text-center text-[13px] text-muted-foreground">
        New to LOOP?{" "}
        <Link href="/register" className="font-medium text-foreground hover:underline">
          Create a business account
        </Link>
      </p>
    </form>
  );
}
