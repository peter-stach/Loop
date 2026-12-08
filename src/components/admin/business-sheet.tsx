"use client";

import { Check, Mail, PauseCircle, PlayCircle, RotateCcw, X } from "lucide-react";

import { OnboardingChecklist } from "@/components/admin/onboarding";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { KeyValueList } from "@/components/shared/key-value";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { StatusBadge, Tag } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { formatCurrency, formatDate, formatNumber } from "@/lib/format";
import { businessStatusMeta, planLabels } from "@/lib/labels";
import type { BusinessStatus, PlatformBusiness } from "@/lib/types";

export function BusinessSheet({
  business,
  onOpenChange,
  onStatusChange,
}: {
  business: PlatformBusiness | null;
  onOpenChange: (open: boolean) => void;
  onStatusChange: (id: string, status: BusinessStatus) => void;
}) {
  return (
    <Sheet open={business !== null} onOpenChange={onOpenChange}>
      <SheetContent className="w-full gap-0 overflow-y-auto sm:max-w-md">
        {business ? (
          <>
            <SheetHeader className="border-b p-6">
              <div className="flex items-center gap-3">
                <PersonAvatar name={business.name} size="lg" square />
                <div className="min-w-0">
                  <SheetTitle className="truncate text-base">{business.name}</SheetTitle>
                  <SheetDescription>
                    {business.category} · {business.city}, {business.country}
                  </SheetDescription>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <StatusBadge tone={businessStatusMeta[business.status].tone}>
                  {businessStatusMeta[business.status].label}
                </StatusBadge>
                <Tag>{planLabels[business.plan]}</Tag>
              </div>
            </SheetHeader>

            <div className="grid grid-cols-3 divide-x border-b">
              {[
                { label: "Customers", value: formatNumber(business.customers) },
                { label: "Locations", value: formatNumber(business.locations) },
                { label: "MRR", value: formatCurrency(business.mrr) },
              ].map((item) => (
                <div key={item.label} className="px-6 py-4">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="mt-1 text-lg font-semibold tabular">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-6 p-6">
              <section>
                <h3 className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">Onboarding</h3>
                <OnboardingChecklist steps={business.onboarding} />
              </section>
              <section>
                <h3 className="mb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">Company</h3>
                <KeyValueList
                  items={[
                    { label: "Legal name", value: business.legalName },
                    { label: "VAT ID", value: <span className="font-mono text-xs">{business.vatId}</span> },
                    { label: "Registration no.", value: <span className="font-mono text-xs">{business.registrationNumber}</span> },
                    { label: "Owner", value: business.owner.name },
                    { label: "Email", value: business.owner.email },
                    { label: "Joined", value: formatDate(business.joinedAt) },
                  ]}
                />
              </section>
            </div>

            <div className="mt-auto flex flex-wrap gap-2 border-t bg-surface p-4">
              <Button variant="outline" asChild>
                <a href={`mailto:${business.owner.email}`}>
                  <Mail />
                  Contact owner
                </a>
              </Button>
              <div className="ml-auto flex gap-2">
                {business.status === "pending" ? (
                  <>
                    <ConfirmDialog
                      trigger={
                        <Button variant="outline">
                          <X />
                          Reject
                        </Button>
                      }
                      title={`Reject ${business.name}?`}
                      description="The applicant will receive an email explaining that the application was not approved."
                      confirmLabel="Reject application"
                      destructive
                      onConfirm={() => onStatusChange(business.id, "rejected")}
                    />
                    <Button onClick={() => onStatusChange(business.id, "onboarding")}>
                      <Check />
                      Approve
                    </Button>
                  </>
                ) : null}
                {business.status === "onboarding" ? (
                  <Button onClick={() => onStatusChange(business.id, "active")}>
                    <Check />
                    Mark as live
                  </Button>
                ) : null}
                {business.status === "active" ? (
                  <ConfirmDialog
                    trigger={
                      <Button variant="destructive">
                        <PauseCircle />
                        Suspend
                      </Button>
                    }
                    title={`Suspend ${business.name}?`}
                    description="Customers will keep their points, but earning and redemptions are paused until the account is reactivated."
                    confirmLabel="Suspend business"
                    destructive
                    onConfirm={() => onStatusChange(business.id, "suspended")}
                  />
                ) : null}
                {business.status === "suspended" ? (
                  <Button onClick={() => onStatusChange(business.id, "active")}>
                    <PlayCircle />
                    Reactivate
                  </Button>
                ) : null}
                {business.status === "rejected" ? (
                  <Button variant="outline" onClick={() => onStatusChange(business.id, "pending")}>
                    <RotateCcw />
                    Reopen application
                  </Button>
                ) : null}
              </div>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
