"use client";

import { PseudoQr } from "@/components/shared/pseudo-qr";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function ShowCodeDialog({
  open,
  onOpenChange,
  title,
  subtitle,
  code,
  footnote,
  action,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle: string;
  code: string;
  footnote?: string;
  action?: React.ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader className="text-center sm:text-center">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{subtitle}</DialogDescription>
        </DialogHeader>
        <div className="mx-auto rounded-xl border bg-white p-4 text-neutral-900">
          <PseudoQr value={code} className="size-48" />
        </div>
        <p className="text-center font-mono text-lg font-medium tracking-[0.2em]">{code}</p>
        {footnote ? <p className="text-center text-xs text-muted-foreground">{footnote}</p> : null}
        {action}
      </DialogContent>
    </Dialog>
  );
}
