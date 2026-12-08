"use client";

import { useState } from "react";
import { toast } from "sonner";

import { sleep } from "@/lib/utils";

/** Local draft state for settings forms: tracks dirtiness and simulates an async save. */
export function useDraft<T>(
  initial: T,
  { successMessage = "Changes saved", onSaved }: { successMessage?: string; onSaved?: (value: T) => void } = {},
) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft);

  const update = <K extends keyof T>(key: K, value: T[K]) => setDraft((current) => ({ ...current, [key]: value }));

  const save = async () => {
    setSaving(true);
    // Replace with the real API call once the backend exists.
    await sleep(700);
    setSaved(draft);
    onSaved?.(draft);
    setSaving(false);
    toast.success(successMessage);
  };

  return { draft, setDraft, update, dirty, saving, save, discard: () => setDraft(saved) };
}
