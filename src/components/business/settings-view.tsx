"use client";

import { useState } from "react";
import { MoreHorizontal, UserPlus } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Field, SettingsSection } from "@/components/shared/field";
import { PageHeader } from "@/components/shared/page-header";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { PersonAvatar } from "@/components/shared/person-avatar";
import { SaveBar } from "@/components/shared/save-bar";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useDraft } from "@/hooks/use-draft";
import type { BusinessAccount } from "@/lib/types";

type TeamMember = { id: string; name: string; email: string; role: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SettingsView({ account, team }: { account: BusinessAccount; team: TeamMember[] }) {
  return (
    <>
      <PageHeader title="Settings" description="Company details, team access and notification preferences." />
      <Tabs defaultValue="general" className="gap-6">
        <UnderlineTabsList>
          <UnderlineTabsTrigger value="general">General</UnderlineTabsTrigger>
          <UnderlineTabsTrigger value="team">Team</UnderlineTabsTrigger>
          <UnderlineTabsTrigger value="notifications">Notifications</UnderlineTabsTrigger>
        </UnderlineTabsList>
        <TabsContent value="general">
          <GeneralSettings account={account} />
        </TabsContent>
        <TabsContent value="team">
          <TeamSettings initialTeam={team} />
        </TabsContent>
        <TabsContent value="notifications">
          <NotificationSettings />
        </TabsContent>
      </Tabs>
    </>
  );
}

function GeneralSettings({ account }: { account: BusinessAccount }) {
  const { draft, update, dirty, saving, save, discard } = useDraft(
    {
      name: account.name,
      legalName: account.legalName,
      vatId: account.vatId,
      email: account.email,
      phone: account.phone,
      website: account.website,
      address: account.address,
    },
    { successMessage: "Company details saved" },
  );
  const errors = {
    name: draft.name.trim() ? undefined : "Required",
    legalName: draft.legalName.trim() ? undefined : "Required",
    email: EMAIL_PATTERN.test(draft.email) ? undefined : "Enter a valid email address",
  };
  const text = (key: keyof typeof draft) => (event: React.ChangeEvent<HTMLInputElement>) => update(key, event.target.value);

  return (
    <Panel>
      <PanelBody className="pt-6">
        <SettingsSection title="Public profile" description="Shown to customers in the LOOP app and on membership cards.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="settings-name" label="Display name" error={errors.name}>
              <Input id="settings-name" value={draft.name} onChange={text("name")} aria-invalid={!!errors.name} />
            </Field>
            <Field id="settings-website" label="Website">
              <Input id="settings-website" value={draft.website} onChange={text("website")} />
            </Field>
          </div>
        </SettingsSection>
        <Separator />
        <SettingsSection title="Company" description="Used on invoices. Must match your company register entry.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="settings-legal" label="Legal name" error={errors.legalName}>
              <Input id="settings-legal" value={draft.legalName} onChange={text("legalName")} aria-invalid={!!errors.legalName} />
            </Field>
            <Field id="settings-vat" label="VAT ID">
              <Input id="settings-vat" value={draft.vatId} onChange={text("vatId")} className="font-mono" />
            </Field>
          </div>
          <Field id="settings-address" label="Registered address">
            <Input id="settings-address" value={draft.address} onChange={text("address")} />
          </Field>
        </SettingsSection>
        <Separator />
        <SettingsSection title="Contact" description="Where LOOP sends invoices and important account notices.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="settings-email" label="Billing email" error={errors.email}>
              <Input id="settings-email" type="email" value={draft.email} onChange={text("email")} aria-invalid={!!errors.email} />
            </Field>
            <Field id="settings-phone" label="Phone">
              <Input id="settings-phone" type="tel" value={draft.phone} onChange={text("phone")} />
            </Field>
          </div>
        </SettingsSection>
      </PanelBody>
      <SaveBar
        visible={dirty}
        saving={saving}
        onSave={save}
        onDiscard={discard}
        disabled={Object.values(errors).some(Boolean)}
      />
    </Panel>
  );
}

function TeamSettings({ initialTeam }: { initialTeam: TeamMember[] }) {
  const [team, setTeam] = useState(initialTeam);
  const [removeTarget, setRemoveTarget] = useState<TeamMember | null>(null);

  return (
    <Panel>
      <PanelHeader
        title="Team members"
        description="People who can sign in to the business portal and staff app."
        action={
          <InviteDialog
            onInvite={(member) => {
              setTeam((current) => [...current, member]);
              toast.success(`Invitation sent to ${member.email}`);
            }}
          />
        }
      />
      <ul className="divide-y border-t">
        {team.map((member) => (
          <li key={member.id} className="flex items-center gap-3 px-5 py-3">
            <PersonAvatar name={member.name} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium">{member.name}</p>
              <p className="truncate text-xs text-muted-foreground">{member.email}</p>
            </div>
            <Tag>{member.role}</Tag>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${member.name}`} disabled={member.role === "Owner"}>
                  <MoreHorizontal />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                {["Manager", "Staff"].map((role) => (
                  <DropdownMenuItem
                    key={role}
                    disabled={member.role === role}
                    onSelect={() => {
                      setTeam((current) => current.map((item) => (item.id === member.id ? { ...item, role } : item)));
                      toast.success(`${member.name} is now ${role}`);
                    }}
                  >
                    Make {role.toLowerCase()}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onSelect={() => setRemoveTarget(member)}>
                  Remove from team
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
        ))}
      </ul>
      <ConfirmDialog
        open={removeTarget !== null}
        onOpenChange={(open) => !open && setRemoveTarget(null)}
        title={`Remove ${removeTarget?.name ?? ""}?`}
        description="They lose access to the business portal and staff app immediately."
        confirmLabel="Remove"
        destructive
        onConfirm={() => {
          if (!removeTarget) return;
          setTeam((current) => current.filter((item) => item.id !== removeTarget.id));
          toast(`${removeTarget.name} removed from the team`);
        }}
      />
    </Panel>
  );
}

function InviteDialog({ onInvite }: { onInvite: (member: TeamMember) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Staff");
  const [submitted, setSubmitted] = useState(false);
  const errors = {
    name: name.trim() ? undefined : "Name is required",
    email: EMAIL_PATTERN.test(email) ? undefined : "Enter a valid email address",
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          setName("");
          setEmail("");
          setSubmitted(false);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <UserPlus />
          Invite
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form
          noValidate
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
            if (errors.name || errors.email) return;
            onInvite({ id: `usr_${Date.now()}`, name: name.trim(), email: email.trim(), role });
            setOpen(false);
          }}
        >
          <DialogHeader>
            <DialogTitle>Invite a team member</DialogTitle>
            <DialogDescription>They’ll receive an email with a link to set up their account.</DialogDescription>
          </DialogHeader>
          <Field id="invite-name" label="Full name" error={submitted ? errors.name : undefined}>
            <Input id="invite-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={submitted && !!errors.name} />
          </Field>
          <Field id="invite-email" label="Email" error={submitted ? errors.email : undefined}>
            <Input id="invite-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={submitted && !!errors.email} />
          </Field>
          <Field id="invite-role" label="Role" description="Managers can edit rewards and settings. Staff can only record purchases.">
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger id="invite-role" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Manager">Manager</SelectItem>
                <SelectItem value="Staff">Staff</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Send invitation</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

const notificationOptions = [
  { id: "weekly", label: "Weekly performance summary", description: "Every Monday at 8:00 — visits, redemptions and top customers." },
  { id: "stock", label: "Low reward stock", description: "When a limited reward drops below 10 remaining." },
  { id: "milestones", label: "Customer milestones", description: "When a customer reaches your highest tier." },
  { id: "billing", label: "Billing and invoices", description: "Required for account security — can’t be turned off.", locked: true },
];

function NotificationSettings() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({ weekly: true, stock: true, milestones: false, billing: true });
  return (
    <Panel>
      <PanelHeader title="Email notifications" description="Sent to jana@morgenrot.at" />
      <ul className="divide-y border-t">
        {notificationOptions.map((option) => (
          <li key={option.id} className="flex items-center justify-between gap-6 px-5 py-4">
            <label htmlFor={`notify-${option.id}`} className="min-w-0">
              <span className="block text-[13px] font-medium">{option.label}</span>
              <span className="block text-xs text-muted-foreground">{option.description}</span>
            </label>
            <Switch
              id={`notify-${option.id}`}
              checked={enabled[option.id]}
              disabled={option.locked}
              onCheckedChange={(checked) => {
                setEnabled((current) => ({ ...current, [option.id]: checked }));
                toast.success(`${option.label} ${checked ? "enabled" : "disabled"}`);
              }}
            />
          </li>
        ))}
      </ul>
    </Panel>
  );
}
