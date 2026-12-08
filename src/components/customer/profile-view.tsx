"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { useCustomerStore } from "@/components/customer/customer-store";
import { CustomerPageTitle } from "@/components/customer/page-title";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Field } from "@/components/shared/field";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { SaveBar } from "@/components/shared/save-bar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useDraft } from "@/hooks/use-draft";
import { formatDate, formatNumber } from "@/lib/format";
import type { CustomerProfile } from "@/lib/types";

const preferenceOptions: { key: keyof CustomerProfile["preferences"]; label: string; description: string }[] = [
  { key: "push", label: "Push notifications", description: "Points earned, rewards ready and level-ups." },
  { key: "email", label: "Email receipts", description: "A short summary after each visit." },
  { key: "monthlySummary", label: "Monthly summary", description: "Your points and progress, once a month." },
  { key: "offers", label: "Offers from businesses", description: "Personalised offers from businesses you’re a member of." },
];

export function ProfileView() {
  const router = useRouter();
  const store = useCustomerStore();
  const { profile, level, memberships, updateProfile } = store;
  const { draft, update, dirty, saving, save, discard } = useDraft(profile, {
    successMessage: "Profile updated",
    onSaved: updateProfile,
  });
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  const errors = {
    firstName: draft.firstName.trim() ? undefined : "Required",
    lastName: draft.lastName.trim() ? undefined : "Required",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email) ? undefined : "Enter a valid email address",
  };
  const text = (key: "firstName" | "lastName" | "email" | "phone" | "city") => (event: React.ChangeEvent<HTMLInputElement>) =>
    update(key, event.target.value);

  const exportData = () => {
    const { profile: p, memberships: m, redemptions, activity } = store;
    const blob = new Blob([JSON.stringify({ profile: p, memberships: m, redemptions, activity }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-loop-data.json";
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Your data export is ready", { description: "my-loop-data.json" });
  };

  return (
    <>
      <CustomerPageTitle title="Profile" />

      <Panel className="mb-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
        <PersonAvatar name={`${profile.firstName} ${profile.lastName}`} size="xl" />
        <div className="flex-1">
          <p className="text-lg font-semibold tracking-tight">
            {profile.firstName} {profile.lastName}
          </p>
          <p className="text-[13px] text-muted-foreground">
            {level.current.name} member · {formatNumber(profile.xp)} XP · since {formatDate(profile.memberSince)}
          </p>
        </div>
        <dl className="flex gap-6 text-[13px]">
          <div>
            <dt className="text-muted-foreground">Cards</dt>
            <dd className="text-base font-semibold tabular">{memberships.length}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Points</dt>
            <dd className="text-base font-semibold tabular">{formatNumber(store.totalPoints)}</dd>
          </div>
        </dl>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Panel>
          <PanelHeader title="Personal details" description="Used by businesses to recognise you at checkout." />
          <PanelBody className="grid gap-4 sm:grid-cols-2">
            <Field id="profile-first" label="First name" error={errors.firstName}>
              <Input id="profile-first" value={draft.firstName} onChange={text("firstName")} aria-invalid={!!errors.firstName} autoComplete="given-name" />
            </Field>
            <Field id="profile-last" label="Last name" error={errors.lastName}>
              <Input id="profile-last" value={draft.lastName} onChange={text("lastName")} aria-invalid={!!errors.lastName} autoComplete="family-name" />
            </Field>
            <Field id="profile-email" label="Email" error={errors.email} className="sm:col-span-2">
              <Input id="profile-email" type="email" value={draft.email} onChange={text("email")} aria-invalid={!!errors.email} autoComplete="email" />
            </Field>
            <Field id="profile-phone" label="Phone">
              <Input id="profile-phone" type="tel" value={draft.phone} onChange={text("phone")} autoComplete="tel" />
            </Field>
            <Field id="profile-city" label="City">
              <Input id="profile-city" value={draft.city} onChange={text("city")} autoComplete="address-level2" />
            </Field>
            <Field id="profile-birthday" label="Birthday" description="You’ll receive birthday bonuses from your businesses.">
              <Input id="profile-birthday" type="date" value={draft.birthday} onChange={(e) => update("birthday", e.target.value)} />
            </Field>
          </PanelBody>
        </Panel>

        <div className="space-y-6">
          <Panel>
            <PanelHeader title="Notifications" />
            <ul className="divide-y border-t">
              {preferenceOptions.map((option) => (
                <li key={option.key} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <label htmlFor={`pref-${option.key}`}>
                    <span className="block text-[13px] font-medium">{option.label}</span>
                    <span className="block text-xs text-muted-foreground">{option.description}</span>
                  </label>
                  <Switch
                    id={`pref-${option.key}`}
                    checked={draft.preferences[option.key]}
                    onCheckedChange={(checked) => update("preferences", { ...draft.preferences, [option.key]: checked })}
                  />
                </li>
              ))}
            </ul>
          </Panel>
          <Panel>
            <PanelHeader title="Privacy & data" description="Your data is stored in the EU and never sold." />
            <PanelBody className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
              <Button variant="outline" onClick={exportData}>
                <Download />
                Download my data
              </Button>
              <Button variant="destructive" onClick={() => setDeleteOpen(true)}>
                <Trash2 />
                Delete account
              </Button>
            </PanelBody>
          </Panel>
        </div>
      </div>

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={(open) => {
          setDeleteOpen(open);
          if (!open) setConfirmText("");
        }}
        title="Delete your LOOP account?"
        description="All cards, points and rewards across every business will be permanently removed. This can’t be undone."
        confirmLabel="Delete account"
        destructive
        confirmDisabled={confirmText !== "DELETE"}
        onConfirm={() => {
          toast("Account deletion requested", { description: "Demo only — nothing was deleted." });
          router.push("/");
        }}
      >
        <Field id="confirm-delete" label="Type DELETE to confirm">
          <Input id="confirm-delete" value={confirmText} onChange={(e) => setConfirmText(e.target.value)} autoComplete="off" />
        </Field>
      </ConfirmDialog>

      <SaveBar layout="tabbar" visible={dirty} saving={saving} onSave={save} onDiscard={discard} disabled={Object.values(errors).some(Boolean)} />
    </>
  );
}
