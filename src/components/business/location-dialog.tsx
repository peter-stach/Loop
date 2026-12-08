"use client";

import { useState } from "react";

import { Field } from "@/components/shared/field";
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
import { Input } from "@/components/ui/input";
import type { Location } from "@/lib/types";

export type LocationInput = Pick<Location, "name" | "address" | "city" | "manager" | "openingHours">;

export function LocationDialog({
  open,
  onOpenChange,
  location,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  location: Location | null;
  onSave: (input: LocationInput) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {open ? (
          <LocationForm
            key={location?.id ?? "new"}
            location={location}
            onSave={(input) => {
              onSave(input);
              onOpenChange(false);
            }}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function LocationForm({ location, onSave }: { location: Location | null; onSave: (input: LocationInput) => void }) {
  const [values, setValues] = useState<LocationInput>({
    name: location?.name ?? "",
    address: location?.address ?? "",
    city: location?.city ?? "",
    manager: location?.manager ?? "",
    openingHours: location?.openingHours ?? "Mon–Fri 7:00–19:00",
  });
  const [submitted, setSubmitted] = useState(false);
  const set = (key: keyof LocationInput) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));
  const errors: Partial<Record<keyof LocationInput, string>> = {
    name: values.name.trim() ? undefined : "Name is required",
    address: values.address.trim() ? undefined : "Address is required",
    city: values.city.trim() ? undefined : "Postcode and city are required",
  };
  const valid = Object.values(errors).every((error) => !error);

  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        if (valid) onSave(values);
      }}
    >
      <DialogHeader>
        <DialogTitle>{location ? `Edit ${location.name}` : "Add location"}</DialogTitle>
        <DialogDescription>Locations let you track visits and assign staff per branch.</DialogDescription>
      </DialogHeader>
      <Field id="location-name" label="Location name" error={submitted ? errors.name : undefined}>
        <Input id="location-name" value={values.name} onChange={set("name")} placeholder="e.g. Josefstadt" aria-invalid={submitted && !!errors.name} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="location-address" label="Street address" error={submitted ? errors.address : undefined}>
          <Input id="location-address" value={values.address} onChange={set("address")} placeholder="Lange Gasse 12" aria-invalid={submitted && !!errors.address} />
        </Field>
        <Field id="location-city" label="Postcode & city" error={submitted ? errors.city : undefined}>
          <Input id="location-city" value={values.city} onChange={set("city")} placeholder="1080 Vienna" aria-invalid={submitted && !!errors.city} />
        </Field>
      </div>
      <Field id="location-manager" label="Manager">
        <Input id="location-manager" value={values.manager} onChange={set("manager")} placeholder="Full name" />
      </Field>
      <Field id="location-hours" label="Opening hours">
        <Input id="location-hours" value={values.openingHours} onChange={set("openingHours")} />
      </Field>
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </DialogClose>
        <Button type="submit">{location ? "Save changes" : "Add location"}</Button>
      </DialogFooter>
    </form>
  );
}
