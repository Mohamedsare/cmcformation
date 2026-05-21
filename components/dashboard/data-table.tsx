"use client";

import { cn } from "@/lib/utils";

export function DataTable({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm",
        className
      )}
    >
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

/** Classes communes : colonnes lisibles, pas de chevauchement, défilement horizontal si besoin */
export const dashboardTableClass =
  "w-max min-w-full table-auto border-separate border-spacing-0";

/** Colonne formation : largeur fixe, une ligne + troncature */
export const formationColumnClass = "w-[220px] max-w-[220px] align-top";

/** Nom de formation : 1 ligne, texte coupé avec … si trop long */
export const formationNameCellClass =
  "block truncate leading-snug";

export function DataTableHeader({ children }: { children: React.ReactNode }) {
  return (
    <thead>
      <tr className="border-b border-gray-200 bg-[#F9FAFB] text-left text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
        {children}
      </tr>
    </thead>
  );
}

export function DataTableBody({ children }: { children: React.ReactNode }) {
  return <tbody className="divide-y divide-gray-100">{children}</tbody>;
}

type CellAlign = "left" | "center" | "right";

const alignClass: Record<CellAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const thBase =
  "whitespace-nowrap px-3 py-2 align-middle text-[10px] sm:px-3.5";

const tdBase =
  "break-words px-3 py-2 align-top text-xs leading-snug text-[#111827] sm:px-3.5";

export function Th({
  children,
  className,
  align = "left",
}: {
  children: React.ReactNode;
  className?: string;
  align?: CellAlign;
}) {
  return (
    <th className={cn(thBase, alignClass[align], className)}>{children}</th>
  );
}

export function Td({
  children,
  className,
  colSpan,
  align = "left",
  /** true = cellule vide centrée (état vide) */
  centered = false,
}: {
  children: React.ReactNode;
  className?: string;
  colSpan?: number;
  align?: CellAlign;
  centered?: boolean;
}) {
  return (
    <td
      colSpan={colSpan}
      className={cn(
        tdBase,
        centered && "align-middle whitespace-normal",
        alignClass[align],
        className
      )}
    >
      {children}
    </td>
  );
}
