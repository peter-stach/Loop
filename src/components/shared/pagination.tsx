"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format";

export function Pagination({
  page,
  pageCount,
  range,
  onPageChange,
  noun = "results",
}: {
  page: number;
  pageCount: number;
  range: { from: number; to: number; total: number };
  onPageChange: (page: number) => void;
  noun?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-t px-5 py-3 text-[13px] text-muted-foreground">
      <span className="tabular">
        {range.total === 0
          ? `No ${noun}`
          : `${formatNumber(range.from)}–${formatNumber(range.to)} of ${formatNumber(range.total)} ${noun}`}
      </span>
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          <ChevronLeft />
        </Button>
        <span className="min-w-14 text-center tabular">
          {page} / {pageCount}
        </span>
        <Button
          variant="outline"
          size="icon-sm"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pageCount}
          aria-label="Next page"
        >
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
