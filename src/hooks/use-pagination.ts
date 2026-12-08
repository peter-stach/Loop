"use client";

import { useState } from "react";

export function usePagination<T>(items: T[], pageSize = 10) {
  const [requestedPage, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  // Clamp instead of syncing state in an effect, so shrinking result sets never show an empty page.
  const page = Math.min(requestedPage, pageCount);
  const start = (page - 1) * pageSize;
  return {
    page,
    pageCount,
    setPage,
    pageItems: items.slice(start, start + pageSize),
    range: { from: items.length === 0 ? 0 : start + 1, to: Math.min(start + pageSize, items.length), total: items.length },
  };
}
