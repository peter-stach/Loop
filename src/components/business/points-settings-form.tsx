"use client";

import { Field, SettingsSection } from "@/components/shared/field";
import { Panel, PanelBody, PanelHeader } from "@/components/shared/panel";
import { SaveBar } from "@/components/shared/save-bar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useDraft } from "@/hooks/use-draft";
import { formatCurrency, formatNumber } from "@/lib/format";
import type { PointsSettings, Tier } from "@/lib/types";

type NumericKey = Exclude<keyof PointsSettings, "rounding">;

const limits: Record<NumericKey, { min: number; max: number; step?: number }> = {
  pointsPerEuro: { min: 1, max: 100 },
  minimumSpend: { min: 0, max: 50, step: 0.5 },
  xpPerVisit: { min: 0, max: 500 },
  xpPerEuro: { min: 0, max: 50 },
  welcomeBonus: { min: 0, max: 5000 },
  birthdayBonus: { min: 0, max: 5000 },
  referralBonus: { min: 0, max: 5000 },
  expiryMonths: { min: 0, max: 36 },
};

function NumberField({
  id,
  label,
  description,
  suffix,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  description?: string;
  suffix: string;
  value: number;
  onChange: (value: number) => void;
  error?: string;
}) {
  return (
    <Field id={id} label={label} description={description} error={error}>
      <div className="relative">
        <Input
          id={id}
          type="number"
          inputMode="decimal"
          value={Number.isNaN(value) ? "" : value}
          onChange={(event) => onChange(event.target.value === "" ? Number.NaN : Number(event.target.value))}
          aria-invalid={!!error}
          className="pr-16 tabular"
        />
        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground">{suffix}</span>
      </div>
    </Field>
  );
}

export function PointsSettingsForm({ settings, tiers }: { settings: PointsSettings; tiers: Tier[] }) {
  const { draft, update, dirty, saving, save, discard } = useDraft(settings, { successMessage: "Points & XP settings saved" });

  const errorFor = (key: NumericKey) => {
    const value = draft[key];
    const { min, max } = limits[key];
    if (Number.isNaN(value)) return "Required";
    if (value < min || value > max) return `Between ${min} and ${max}`;
    return undefined;
  };
  const hasErrors = (Object.keys(limits) as NumericKey[]).some((key) => errorFor(key));
  const numberProps = (key: NumericKey) => ({
    id: `points-${key}`,
    value: draft[key],
    onChange: (value: number) => update(key, value),
    error: errorFor(key),
  });

  const exampleSpend = 8.5;
  const basePoints = (draft.rounding === "down" ? Math.floor : Math.round)(exampleSpend * (draft.pointsPerEuro || 0));
  const exampleXp = (draft.xpPerVisit || 0) + Math.floor(exampleSpend * (draft.xpPerEuro || 0));

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Panel>
          <PanelBody className="pt-6">
            <SettingsSection title="Earning points" description="Points are the currency members spend on rewards.">
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberField label="Points per €1 spent" suffix="pts" {...numberProps("pointsPerEuro")} />
                <NumberField label="Minimum purchase" suffix="EUR" description="Smaller purchases don’t earn points." {...numberProps("minimumSpend")} />
              </div>
              <Field id="points-rounding" label="Rounding">
                <Select value={draft.rounding} onValueChange={(value) => update("rounding", value as PointsSettings["rounding"])}>
                  <SelectTrigger id="points-rounding" className="w-full sm:w-64">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="down">Round down (recommended)</SelectItem>
                    <SelectItem value="nearest">Round to nearest point</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </SettingsSection>
            <Separator />
            <SettingsSection title="Experience (XP)" description="XP never expires and decides which tier a member belongs to.">
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberField label="XP per visit" suffix="XP" {...numberProps("xpPerVisit")} />
                <NumberField label="XP per €1 spent" suffix="XP" {...numberProps("xpPerEuro")} />
              </div>
            </SettingsSection>
            <Separator />
            <SettingsSection title="Bonuses" description="One-off points that reward key moments in the customer relationship.">
              <div className="grid gap-4 sm:grid-cols-3">
                <NumberField label="Welcome" suffix="pts" {...numberProps("welcomeBonus")} />
                <NumberField label="Birthday" suffix="pts" {...numberProps("birthdayBonus")} />
                <NumberField label="Referral" suffix="pts" {...numberProps("referralBonus")} />
              </div>
            </SettingsSection>
            <Separator />
            <SettingsSection title="Expiry" description="Unused points expire after a period of inactivity. Members are reminded 30 days before.">
              <Field id="points-expiry" label="Points expire after">
                <Select value={String(draft.expiryMonths)} onValueChange={(value) => update("expiryMonths", Number(value))}>
                  <SelectTrigger id="points-expiry" className="w-full sm:w-64">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Never</SelectItem>
                    <SelectItem value="6">6 months of inactivity</SelectItem>
                    <SelectItem value="12">12 months of inactivity</SelectItem>
                    <SelectItem value="24">24 months of inactivity</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </SettingsSection>
          </PanelBody>
        </Panel>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Panel>
            <PanelHeader title="Example purchase" description={`A ${formatCurrency(exampleSpend, { precise: true })} flat white and croissant`} />
            <PanelBody className="space-y-4">
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border bg-border">
                <div className="bg-card p-3">
                  <p className="text-xs text-muted-foreground">Points</p>
                  <p className="text-xl font-semibold tabular">{formatNumber(basePoints)}</p>
                </div>
                <div className="bg-card p-3">
                  <p className="text-xs text-muted-foreground">XP</p>
                  <p className="text-xl font-semibold tabular">{formatNumber(exampleXp)}</p>
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">With tier multipliers</p>
                <ul className="divide-y text-[13px]">
                  {[...tiers]
                    .sort((a, b) => a.minXp - b.minXp)
                    .map((tier) => (
                      <li key={tier.id} className="flex justify-between py-2">
                        <span>
                          {tier.name} <span className="text-muted-foreground">· {tier.multiplier}×</span>
                        </span>
                        <span className="font-medium tabular">{formatNumber(Math.floor(basePoints * tier.multiplier))} pts</span>
                      </li>
                    ))}
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">
                At {formatNumber(draft.pointsPerEuro || 0)} pts per euro, a free cappuccino (180 pts) is earned after about{" "}
                {formatCurrency(180 / Math.max(draft.pointsPerEuro || 1, 1))} of purchases.
              </p>
            </PanelBody>
          </Panel>
        </aside>
      </div>
      <SaveBar visible={dirty} saving={saving} onSave={save} onDiscard={discard} disabled={hasErrors} />
    </>
  );
}
