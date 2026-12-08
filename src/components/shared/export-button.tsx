"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { downloadCsv } from "@/lib/csv";

export function ExportButton({
  filename,
  getRows,
  label = "Export",
}: {
  filename: string;
  getRows: () => Record<string, string | number | null>[];
  label?: string;
}) {
  return (
    <Button
      variant="outline"
      onClick={() => {
        const rows = getRows();
        if (rows.length === 0) {
          toast.error("Nothing to export with the current filters");
          return;
        }
        downloadCsv(filename, rows);
        toast.success(`Exported ${rows.length} rows`, { description: filename });
      }}
    >
      <Download />
      {label}
    </Button>
  );
}
