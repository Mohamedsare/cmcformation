"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DASHBOARD_PAGE_SIZE, getPageNumbers } from "@/lib/dashboard/pagination";
import { cn } from "@/lib/utils";

interface DashboardPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  rangeStart: number;
  rangeEnd: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
  className?: string;
}

export function DashboardPagination({
  currentPage,
  totalPages,
  totalItems,
  rangeStart,
  rangeEnd,
  onPageChange,
  itemLabel = "éléments",
  className,
}: DashboardPaginationProps) {
  if (totalItems === 0) {
    return (
      <p className={cn("text-sm text-[#6B7280]", className)}>
        Aucun {itemLabel} à afficher.
      </p>
    );
  }

  const pages = getPageNumbers(currentPage, totalPages);
  const showNav = totalPages > 1;

  return (
    <div
      className={cn(
        "flex flex-col gap-4 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <p className="text-sm text-[#6B7280]">
        {totalItems <= 1 ? (
          <>
            <span className="font-semibold text-[#111827]">{totalItems}</span> {itemLabel}
          </>
        ) : (
          <>
            Affichage de{" "}
            <span className="font-semibold text-[#111827]">{rangeStart}</span> à{" "}
            <span className="font-semibold text-[#111827]">{rangeEnd}</span> sur{" "}
            <span className="font-semibold text-[#111827]">{totalItems}</span> {itemLabel}
            {showNav && (
              <>
                {" "}
                · <span className="font-semibold text-[#111827]">{DASHBOARD_PAGE_SIZE}</span> par
                page
              </>
            )}
          </>
        )}
      </p>

      {showNav && (
        <nav
          aria-label="Pagination du tableau de bord"
          className="flex flex-wrap items-center justify-center gap-2 sm:justify-end"
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            aria-label="Page précédente"
            className="gap-1"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Précédent</span>
          </Button>

          <div className="flex items-center gap-1">
            {pages.map((p, i) =>
              p === "ellipsis" ? (
                <span key={`ellipsis-${i}`} className="px-2 text-[#6B7280]">
                  …
                </span>
              ) : (
                <button
                  key={p}
                  type="button"
                  onClick={() => onPageChange(p)}
                  aria-label={`Page ${p}`}
                  aria-current={p === currentPage ? "page" : undefined}
                  className={cn(
                    "flex h-9 min-w-9 items-center justify-center rounded-lg text-sm font-semibold transition-colors",
                    p === currentPage
                      ? "bg-[#1E3A5F] text-white shadow-sm"
                      : "text-[#6B7280] ring-1 ring-gray-200 hover:bg-[#F9FAFB]"
                  )}
                >
                  {p}
                </button>
              )
            )}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            aria-label="Page suivante"
            className="gap-1"
          >
            <span className="hidden sm:inline">Suivant</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </nav>
      )}
    </div>
  );
}
