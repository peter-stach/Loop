"use client";

import { useState } from "react";
import { Check, Download, Landmark } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Field } from "@/components/shared/field";
import { PageHeader } from "@/components/shared/page-header";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency, formatDate, formatNumber } from "@/lib/format";
import type { BillingCycle, BusinessAccount, Invoice, Plan, PlanId } from "@/lib/types";
import { cn } from "@/lib/utils";

function downloadInvoice(invoice: Invoice, account: BusinessAccount) {
  const lines = [
    "LOOP Technologies GmbH · Mariahilfer Straße 47 · 1060 Vienna · ATU77834512",
    "",
    `Invoice ${invoice.number}`,
    `Issued ${formatDate(invoice.issuedAt)}`,
    "",
    `Bill to: ${account.legalName}, ${account.address}, VAT ${account.vatId}`,
    "",
    `LOOP Professional — monthly subscription    ${formatCurrency(invoice.amount, { precise: true })}`,
    `Reverse charge — VAT to be accounted for by the recipient`,
    "",
    `Total    ${formatCurrency(invoice.amount, { precise: true })}`,
    `Status   ${invoice.status === "paid" ? "Paid via SEPA Direct Debit" : "Open"}`,
  ];
  const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${invoice.number}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

function UsageMeter({ label, used, limit }: { label: string; used: number; limit: number | null }) {
  const pct = limit ? Math.min(100, (used / limit) * 100) : 0;
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[13px]">
        <span>{label}</span>
        <span className="text-muted-foreground tabular">
          {formatNumber(used)} / {limit === null ? "Unlimited" : formatNumber(limit)}
        </span>
      </div>
      <Progress value={pct} className="h-1.5" indicatorClassName={pct > 85 ? "bg-warning" : "bg-brand"} aria-label={`${label} usage`} />
    </div>
  );
}

export function SubscriptionView({
  account,
  plans,
  invoices,
  usage,
}: {
  account: BusinessAccount;
  plans: Plan[];
  invoices: Invoice[];
  usage: { members: number; locations: number; staff: number };
}) {
  const [planId, setPlanId] = useState<PlanId>(account.plan);
  const [cycle, setCycle] = useState<BillingCycle>(account.cycle);
  const [pendingPlan, setPendingPlan] = useState<Plan | null>(null);
  const [iban, setIban] = useState("AT61 •••• •••• •••• 4821");
  const plan = plans.find((item) => item.id === planId) ?? plans[0];
  const planIndex = plans.findIndex((item) => item.id === planId);
  const price = cycle === "monthly" ? plan.priceMonthly : plan.priceYearly;

  return (
    <>
      <PageHeader title="Subscription" description="Your LOOP plan, usage and billing history." />

      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <PanelHeader
            title="Current plan"
            action={<StatusBadge tone="success">Active</StatusBadge>}
          />
          <PanelBody className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-2xl font-semibold tracking-tight">{plan.name}</p>
                <p className="text-[13px] text-muted-foreground">
                  {formatCurrency(price)} per {cycle === "monthly" ? "month" : "year"} · renews {formatDate(account.renewsAt)}
                </p>
              </div>
              <Tabs
                value={cycle}
                onValueChange={(value) => {
                  setCycle(value as BillingCycle);
                  toast.success(value === "yearly" ? "Switched to yearly billing — 2 months free" : "Switched to monthly billing", {
                    description: "Takes effect at the next renewal.",
                  });
                }}
              >
                <TabsList aria-label="Billing cycle">
                  <TabsTrigger value="monthly">Monthly</TabsTrigger>
                  <TabsTrigger value="yearly">Yearly · −17%</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <UsageMeter label="Active members" used={usage.members} limit={plan.limits.members} />
              <UsageMeter label="Locations" used={usage.locations} limit={plan.limits.locations} />
              <UsageMeter label="Staff accounts" used={usage.staff} limit={plan.limits.staff} />
            </div>
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader title="Payment method" />
          <PanelBody className="space-y-4">
            <div className="flex items-center gap-3 rounded-md border bg-surface p-3">
              <span className="flex size-9 items-center justify-center rounded-md border bg-background">
                <Landmark className="size-4 text-muted-foreground" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-medium">SEPA Direct Debit</p>
                <p className="truncate font-mono text-xs text-muted-foreground">{iban}</p>
              </div>
            </div>
            <UpdateIbanDialog
              onSave={(value) => {
                const compact = value.replace(/\s+/g, "").toUpperCase();
                setIban(`${compact.slice(0, 4)} •••• •••• •••• ${compact.slice(-4)}`);
                toast.success("Payment method updated");
              }}
            />
            <p className="text-xs text-muted-foreground">Invoices are sent to {account.email}.</p>
          </PanelBody>
        </Panel>
      </div>

      <h2 className="mb-3 text-sm font-medium">Plans</h2>
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {plans.map((item, index) => {
          const current = item.id === planId;
          return (
            <Panel key={item.id} className={cn("flex flex-col p-5", current && "border-foreground/30 ring-1 ring-foreground/10")}>
              <div className="flex items-center justify-between">
                <p className="font-medium">{item.name}</p>
                {current ? <StatusBadge tone="brand" dot={false}>Current</StatusBadge> : null}
              </div>
              <p className="mt-2 text-2xl font-semibold tracking-tight tabular">
                {formatCurrency(cycle === "monthly" ? item.priceMonthly : item.priceYearly)}
                <span className="text-sm font-normal text-muted-foreground">/{cycle === "monthly" ? "mo" : "yr"}</span>
              </p>
              <ul className="mt-4 mb-5 space-y-2 text-[13px]">
                {item.features.slice(0, 4).map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-brand" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-auto"
                variant={current ? "outline" : index > planIndex ? "default" : "outline"}
                disabled={current}
                onClick={() => setPendingPlan(item)}
              >
                {current ? "Current plan" : index > planIndex ? `Upgrade to ${item.name}` : `Downgrade to ${item.name}`}
              </Button>
            </Panel>
          );
        })}
      </div>

      <Panel>
        <PanelHeader title="Invoices" description="All amounts exclude VAT (reverse charge)." />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-10">
                <span className="sr-only">Download</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-mono text-xs">{invoice.number}</TableCell>
                <TableCell className="text-muted-foreground">{formatDate(invoice.issuedAt)}</TableCell>
                <TableCell className="text-right tabular">{formatCurrency(invoice.amount, { precise: true })}</TableCell>
                <TableCell>
                  <StatusBadge tone={invoice.status === "paid" ? "success" : "warning"}>
                    {invoice.status === "paid" ? "Paid" : "Open"}
                  </StatusBadge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon-sm" aria-label={`Download ${invoice.number}`} onClick={() => downloadInvoice(invoice, account)}>
                    <Download />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>

      <ConfirmDialog
        open={pendingPlan !== null}
        onOpenChange={(open) => !open && setPendingPlan(null)}
        title={`Switch to ${pendingPlan?.name ?? ""}?`}
        description={
          pendingPlan && plans.indexOf(pendingPlan) > planIndex
            ? `Your new price is ${formatCurrency(pendingPlan.priceMonthly)}/month. The difference for this period is charged pro rata today.`
            : "The change takes effect at your next renewal. Features above the new plan’s limits will become read-only."
        }
        confirmLabel="Confirm change"
        onConfirm={() => {
          if (!pendingPlan) return;
          setPlanId(pendingPlan.id);
          toast.success(`You’re now on ${pendingPlan.name}`);
        }}
      />
    </>
  );
}

function UpdateIbanDialog({ onSave }: { onSave: (iban: string) => void }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [holder, setHolder] = useState("Kaffee Morgenrot GmbH");
  const [submitted, setSubmitted] = useState(false);
  const compact = value.replace(/\s+/g, "").toUpperCase();
  const error = /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(compact) ? undefined : "Enter a valid IBAN, e.g. AT61 1904 3002 3457 3201";

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          setValue("");
          setSubmitted(false);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full">
          Update payment method
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form
          noValidate
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
            if (error) return;
            onSave(value);
            setOpen(false);
          }}
        >
          <DialogHeader>
            <DialogTitle>Update SEPA mandate</DialogTitle>
            <DialogDescription>Demo only — no real mandate is created and nothing is charged.</DialogDescription>
          </DialogHeader>
          <Field id="iban-holder" label="Account holder">
            <Input id="iban-holder" value={holder} onChange={(e) => setHolder(e.target.value)} />
          </Field>
          <Field id="iban" label="IBAN" error={submitted ? error : undefined}>
            <Input id="iban" value={value} onChange={(e) => setValue(e.target.value)} placeholder="AT61 1904 3002 3457 3201" className="font-mono" aria-invalid={submitted && !!error} />
          </Field>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
