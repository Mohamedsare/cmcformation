export const DASHBOARD_PAGE_SIZE = 20;

export function getTotalPages(totalItems: number, pageSize = DASHBOARD_PAGE_SIZE): number {
  return Math.max(1, Math.ceil(totalItems / pageSize));
}

export function paginateSlice<T>(
  items: T[],
  page: number,
  pageSize = DASHBOARD_PAGE_SIZE
): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

export function clampPage(page: number, totalItems: number, pageSize = DASHBOARD_PAGE_SIZE): number {
  return Math.min(Math.max(1, page), getTotalPages(totalItems, pageSize));
}

export function getPageRange(
  page: number,
  totalItems: number,
  pageSize = DASHBOARD_PAGE_SIZE
): { start: number; end: number } {
  if (totalItems === 0) return { start: 0, end: 0 };
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);
  return { start, end };
}

export function getPageNumbers(
  current: number,
  total: number
): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [1];

  if (current > 3) pages.push("ellipsis");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) pages.push("ellipsis");

  pages.push(total);

  return pages;
}
