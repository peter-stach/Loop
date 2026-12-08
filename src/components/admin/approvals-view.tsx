"use client";

import { useState } from "react";
import { Check, CheckCircle2, FileText, MessageSquare, Send, X } from "lucide-react";
import { toast } from "sonner";

import { OnboardingMeter } from "@/components/admin/onboarding";
import { Panel } from "@/components/shared/panel";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { EmptyState } from "@/components/shared/states";
import { Tag } from "@/components/shared/status-badge";
import { UnderlineTabsList, UnderlineTabsTrigger } from "@/components/shared/underline-tabs";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { formatDate, formatRelative } from "@/lib/format";
import { planLabels } from "@/lib/labels";
import type { PlatformBusiness } from "@/lib/types";

type DialogState = { type: "reject" | "info"; business: PlatformBusiness } | null;

const rejectReasons = [
  "Company registration could not be verified",
  "Business category not supported",
  "Duplicate application",
  "Other",
];

export function ApprovalsView({ initialBusinesses }: { initialBusinesses: PlatformBusiness[] }) {
  const [businesses, setBusinesses] = useState(initialBusinesses);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [message, setMessage] = useState("");
  const [reason, setReason] = useState(rejectReasons[0]);

  const pending = businesses
    .filter((business) => business.status === "pending")
    .sort((a, b) => (a.submittedAt ?? "").localeCompare(b.submittedAt ?? ""));
  const onboarding = businesses.filter((business) => business.status === "onboarding");

  const approve = (business: PlatformBusiness) => {
    setBusinesses((current) =>
      current.map((item) =>
        item.id === business.id
          ? { ...item, status: "onboarding", onboarding: item.onboarding.map((step, i) => ({ ...step, done: step.done || i < 2 })) }
          : item,
      ),
    );
    toast.success(`${business.name} approved`, { description: "Welcome email sent to " + business.owner.email });
  };

  const closeDialog = () => {
    setDialog(null);
    setMessage("");
    setReason(rejectReasons[0]);
  };

  const submitDialog = () => {
    if (!dialog) return;
    if (dialog.type === "reject") {
      setBusinesses((current) => current.map((item) => (item.id === dialog.business.id ? { ...item, status: "rejected" } : item)));
      toast(`${dialog.business.name} rejected`, { description: reason });
    } else {
      toast.success("Request sent", { description: `${dialog.business.owner.name} will be notified by email.` });
    }
    closeDialog();
  };

  return (
    <>
      <Tabs defaultValue="review" className="gap-4">
        <UnderlineTabsList>
          <UnderlineTabsTrigger value="review">
            Awaiting review <span className="text-xs font-normal text-muted-foreground tabular">{pending.length}</span>
          </UnderlineTabsTrigger>
          <UnderlineTabsTrigger value="onboarding">
            Onboarding <span className="text-xs font-normal text-muted-foreground tabular">{onboarding.length}</span>
          </UnderlineTabsTrigger>
        </UnderlineTabsList>

        <TabsContent value="review" className="space-y-3">
          {pending.length === 0 ? (
            <Panel>
              <EmptyState
                icon={CheckCircle2}
                title="The approval queue is clear"
                description="New applications will appear here as soon as businesses submit their documents."
              />
            </Panel>
          ) : (
            pending.map((business) => (
              <Panel key={business.id} className="animate-fade-in">
                <div className="flex flex-col gap-5 p-5 lg:flex-row lg:items-start">
                  <div className="flex min-w-0 flex-1 gap-4">
                    <PersonAvatar name={business.name} size="lg" square />
                    <div className="min-w-0 space-y-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-medium">{business.name}</h3>
                          <Tag>{planLabels[business.plan]}</Tag>
                        </div>
                        <p className="text-[13px] text-muted-foreground">
                          {business.category} · {business.city}, {business.country} · Submitted{" "}
                          {formatRelative(business.submittedAt ?? business.joinedAt)}
                        </p>
                      </div>
                      <dl className="grid grid-cols-2 gap-x-8 gap-y-2 text-[13px] sm:grid-cols-4">
                        <div>
                          <dt className="text-xs text-muted-foreground">Owner</dt>
                          <dd className="truncate">{business.owner.name}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-muted-foreground">VAT ID</dt>
                          <dd className="font-mono text-xs leading-5">{business.vatId}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-muted-foreground">Registration</dt>
                          <dd className="font-mono text-xs leading-5">{business.registrationNumber}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-muted-foreground">Locations</dt>
                          <dd className="tabular">{business.locations}</dd>
                        </div>
                      </dl>
                      <div className="flex flex-wrap gap-2">
                        {["Trade register extract.pdf", "Owner ID verification"].map((doc) => (
                          <span key={doc} className="inline-flex items-center gap-1.5 rounded-md border bg-surface px-2 py-1 text-xs">
                            <FileText className="size-3.5 text-muted-foreground" />
                            {doc}
                            <Check className="size-3 text-success" aria-label="verified" />
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2 lg:justify-end">
                    <Button variant="ghost" onClick={() => setDialog({ type: "info", business })}>
                      <MessageSquare />
                      Request info
                    </Button>
                    <Button variant="outline" onClick={() => setDialog({ type: "reject", business })}>
                      <X />
                      Reject
                    </Button>
                    <Button onClick={() => approve(business)}>
                      <Check />
                      Approve
                    </Button>
                  </div>
                </div>
              </Panel>
            ))
          )}
        </TabsContent>

        <TabsContent value="onboarding">
          <Panel>
            {onboarding.length === 0 ? (
              <EmptyState title="No businesses are onboarding" description="Approved businesses appear here until they record their first transaction." />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Business</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead className="hidden md:table-cell">Next step</TableHead>
                    <TableHead className="hidden sm:table-cell">Approved</TableHead>
                    <TableHead className="text-right">
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {onboarding.map((business) => (
                    <TableRow key={business.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <PersonAvatar name={business.name} square />
                          <div>
                            <p className="font-medium">{business.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {planLabels[business.plan]} · {business.city}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <OnboardingMeter steps={business.onboarding} />
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground md:table-cell">
                        {business.onboarding.find((step) => !step.done)?.label ?? "Complete"}
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground sm:table-cell">{formatDate(business.joinedAt)}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toast.success("Reminder sent", { description: `${business.owner.name} · ${business.owner.email}` })}
                        >
                          <Send />
                          Send reminder
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Panel>
        </TabsContent>
      </Tabs>

      <Dialog open={dialog !== null} onOpenChange={(open) => !open && closeDialog()}>
        <DialogContent className="sm:max-w-md">
          {dialog ? (
            <>
              <DialogHeader>
                <DialogTitle>
                  {dialog.type === "reject" ? `Reject ${dialog.business.name}` : `Request information`}
                </DialogTitle>
                <DialogDescription>
                  {dialog.type === "reject"
                    ? "The applicant will be notified by email. This can be reopened later."
                    : `Ask ${dialog.business.owner.name} for missing details. The application stays in the queue.`}
                </DialogDescription>
              </DialogHeader>
              {dialog.type === "reject" ? (
                <RadioGroup value={reason} onValueChange={setReason} className="gap-2.5">
                  {rejectReasons.map((option) => (
                    <Label key={option} className="flex items-center gap-2.5 font-normal">
                      <RadioGroupItem value={option} />
                      {option}
                    </Label>
                  ))}
                </RadioGroup>
              ) : (
                <Textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="e.g. Please upload a trade register extract that is less than 3 months old."
                  rows={4}
                  aria-label="Message to applicant"
                />
              )}
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button
                  variant={dialog.type === "reject" ? "destructive" : "default"}
                  onClick={submitDialog}
                  disabled={dialog.type === "info" && message.trim().length < 5}
                >
                  {dialog.type === "reject" ? "Reject application" : "Send request"}
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
