"use client";

import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Sticky bar shown while a settings form has unsaved changes. */
export function SaveBar({
  visible,
  saving,
  onSave,
  onDiscard,
  disabled,
  layout = "sidebar",
}: {
  visible: boolean;
  saving: boolean;
  onSave: () => void;
  onDiscard: () => void;
  disabled?: boolean;
  /** "sidebar" offsets for the dashboard sidebar; "tabbar" clears the customer mobile tab bar. */
  layout?: "sidebar" | "tabbar";
}) {
  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "pointer-events-none fixed inset-x-0 z-40 flex justify-center px-4 transition-all duration-200",
        layout === "sidebar" ? "bottom-4 lg:pl-60" : "bottom-20 md:bottom-6",
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      <div
        className={cn(
          "flex w-full max-w-lg items-center gap-3 rounded-lg border bg-popover py-2 pr-2 pl-4 shadow-lg",
          visible && "pointer-events-auto",
        )}
      >
        <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
        <p className="text-[13px] font-medium">Unsaved changes</p>
        <div className="ml-auto flex gap-2">
          <Button variant="ghost" onClick={onDiscard} disabled={saving} tabIndex={visible ? 0 : -1}>
            Discard
          </Button>
          <Button onClick={onSave} disabled={saving || disabled} tabIndex={visible ? 0 : -1}>
            {saving ? <Loader2 className="animate-spin" /> : null}
            {saving ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </div>
    </div>
  );
}
