"use client";

import { useState } from "react";
import { Calendar, Download, RefreshCw, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { useToast } from "./toast";
import { downloadCsv } from "@/lib/dashboard/export";
import { cn } from "@/lib/utils";

const periods = ["7j", "30j", "90j", "12m", "Année"] as const;

interface DashboardToolbarProps {
  period: string;
  onPeriodChange: (p: string) => void;
  lastUpdated?: string;
  onRefresh?: () => void;
  onExport?: () => void;
}

export function DashboardToolbar({
  period,
  onPeriodChange,
  lastUpdated = "À l'instant",
  onRefresh,
  onExport,
}: DashboardToolbarProps) {
  const { toast } = useToast();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [showRevenue, setShowRevenue] = useState(true);
  const [showInscriptions, setShowInscriptions] = useState(true);
  const [showAlerts, setShowAlerts] = useState(true);

  function handleRefresh() {
    onRefresh?.();
    toast({ title: "Données actualisées", description: `Période : ${period}` });
  }

  function handleExport() {
    if (onExport) {
      onExport();
    } else {
      downloadCsv("tableau-de-bord-cmc.csv", ["Indicateur", "Valeur"], [
        ["Période", period],
        ["Export", new Date().toLocaleString("fr-FR")],
      ]);
      toast({ title: "Export téléchargé", description: "tableau-de-bord-cmc.csv" });
    }
  }

  function applyFilters() {
    setFiltersOpen(false);
    toast({
      title: "Filtres appliqués",
      description: [
        showRevenue && "Revenus",
        showInscriptions && "Inscriptions",
        showAlerts && "Alertes",
      ]
        .filter(Boolean)
        .join(", "),
    });
  }

  return (
    <>
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
            <Calendar className="h-3.5 w-3.5" />
            Période
          </span>
          {periods.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onPeriodChange(p)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors",
                period === p
                  ? "bg-[#1E3A5F] text-white shadow-sm"
                  : "bg-[#F9FAFB] text-[#6B7280] hover:bg-gray-100"
              )}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs text-[#6B7280]">
            MAJ : <span className="font-medium text-[#111827]">{lastUpdated}</span>
          </p>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => setFiltersOpen(true)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtres
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4" />
            Actualiser
          </Button>
          <Button variant="accent" size="sm" className="gap-1.5" onClick={handleExport}>
            <Download className="h-4 w-4" />
            Exporter
          </Button>
        </div>
      </div>

      <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
        <SheetContent>
          <SheetTitle>Filtres du tableau de bord</SheetTitle>
          <SheetDescription>Afficher ou masquer les sections</SheetDescription>
          <div className="mt-6 space-y-4">
            {[
              { id: "revenue", label: "Graphiques revenus", checked: showRevenue, set: setShowRevenue },
              {
                id: "inscr",
                label: "Inscriptions & pipeline",
                checked: showInscriptions,
                set: setShowInscriptions,
              },
              { id: "alerts", label: "Alertes & insights", checked: showAlerts, set: setShowAlerts },
            ].map((f) => (
              <label
                key={f.id}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-100 p-3"
              >
                <input
                  type="checkbox"
                  checked={f.checked}
                  onChange={(e) => f.set(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <span className="text-sm font-medium">{f.label}</span>
              </label>
            ))}
            <Button variant="accent" className="w-full" onClick={applyFilters}>
              Appliquer
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
