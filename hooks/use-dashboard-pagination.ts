"use client";

import { useEffect, useMemo, useState } from "react";
import {
  DASHBOARD_PAGE_SIZE,
  clampPage,
  getPageRange,
  getTotalPages,
  paginateSlice,
} from "@/lib/dashboard/pagination";

const NO_RESET: readonly unknown[] = [];

export function useDashboardPagination<T>(
  items: T[],
  resetDeps: readonly unknown[] = NO_RESET
) {
  const [page, setPage] = useState(1);

  const totalItems = items.length;
  const totalPages = getTotalPages(totalItems);
  const pageSize = DASHBOARD_PAGE_SIZE;

  useEffect(() => {
    setPage(1);
  }, resetDeps);

  useEffect(() => {
    setPage((current) => clampPage(current, totalItems));
  }, [totalItems]);

  const pageItems = useMemo(
    () => paginateSlice(items, page),
    [items, page]
  );

  const { start: rangeStart, end: rangeEnd } = getPageRange(page, totalItems);

  return {
    page,
    setPage,
    pageItems,
    totalPages,
    totalItems,
    pageSize,
    rangeStart,
    rangeEnd,
  };
}
