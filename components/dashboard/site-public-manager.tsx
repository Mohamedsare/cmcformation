"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Eye,
  Globe,
  Monitor,
  RefreshCw,
  Save,
  Settings2,
  TrendingUp,
  Users,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { SimpleBarChart } from "@/components/dashboard/charts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/dashboard/toast";
import { dispatchSiteSettingsUpdated } from "@/hooks/use-site-public-settings";
import { useSitePublicAnalytics } from "@/hooks/use-site-public-analytics";
import {
  clearAnalytics,
  getLiveVisitorsDetail,
} from "@/lib/site-public/analytics";
import {
  DEFAULT_SITE_PUBLIC_SETTINGS,
  getSitePublicSettings,
  resetSitePublicSettings,
  saveSitePublicSettings,
} from "@/lib/site-public/site-settings";
import type { SitePublicSettings } from "@/lib/site-public/types";
import { cn } from "@/lib/utils";

const PAGE_LABELS: Record<string, string> = {
  "/": "Accueil",
  "/formations": "Catalogue formations",
  "/inscription": "Frais & inscription",
  "/contact": "Contact",
  "/a-propos": "À propos",
  "/faq": "FAQ",
  "/galerie": "Galerie",
};

function pageLabel(path: string) {
  if (PAGE_LABELS[path]) return PAGE_LABELS[path];
  if (path.startsWith("/formations/")) return `Formation : ${path.split("/").pop()}`;
  return path;
}

export function SitePublicManager() {
  const { toast } = useToast();
  const { summary, lastUpdate, refresh } = useSitePublicAnalytics(5000);
  const [tab, setTab] = useState<"analytics" | "gestion">("analytics");
  const [settings, setSettings] = useState<SitePublicSettings>(
    DEFAULT_SITE_PUBLIC_SETTINGS
  );
  const [liveDetail, setLiveDetail] = useState(
    [] as ReturnType<typeof getLiveVisitorsDetail>
  );

  useEffect(() => {
    setSettings(getSitePublicSettings());
  }, []);

  useEffect(() => {
    setLiveDetail(getLiveVisitorsDetail());
    const id = setInterval(() => setLiveDetail(getLiveVisitorsDetail()), 5000);
    return () => clearInterval(id);
  }, []);

  function handleSaveSettings() {
    saveSitePublicSettings(settings);
    dispatchSiteSettingsUpdated();
    toast({ title: "Site public mis à jour", description: "Modifications enregistrées." });
  }

  function handleResetSettings() {
    if (!window.confirm("Réinitialiser tous les paramètres du site public ?")) return;
    setSettings(resetSitePublicSettings());
    dispatchSiteSettingsUpdated();
    toast({ title: "Paramètres réinitialisés" });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2 rounded-xl border border-gray-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setTab("analytics")}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-semibold",
              tab === "analytics" ? "bg-[#1E3A5F] text-white" : "text-[#6B7280]"
            )}
          >
            <Activity className="mr-1.5 inline h-4 w-4" />
            Analytiques
          </button>
          <button
            type="button"
            onClick={() => setTab("gestion")}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-semibold",
              tab === "gestion" ? "bg-[#1E3A5F] text-white" : "text-[#6B7280]"
            )}
          >
            <Settings2 className="mr-1.5 inline h-4 w-4" />
            Gestion du site
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-[#6B7280]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Temps réel
            {lastUpdate && (
              <> · {lastUpdate.toLocaleTimeString("fr-FR")}</>
            )}
          </span>
          <Button variant="outline" size="sm" className="gap-1.5" onClick={refresh}>
            <RefreshCw className="h-4 w-4" />
            Actualiser
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/" target="_blank">
              <Globe className="h-4 w-4" />
              Voir le site
            </Link>
          </Button>
        </div>
      </div>

      {tab === "analytics" ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Visiteurs en ligne"
              value={String(summary.liveVisitors)}
              icon={Users}
              accent="green"
            />
            <StatCard
              title="Vues aujourd'hui"
              value={String(summary.todayViews)}
              subtitle={
                summary.yesterdayViews > 0
                  ? `${summary.yesterdayViews} vues hier`
                  : undefined
              }
              trend={
                summary.yesterdayViews > 0
                  ? Math.round(
                      ((summary.todayViews - summary.yesterdayViews) /
                        summary.yesterdayViews) *
                        100
                    )
                  : undefined
              }
              icon={Eye}
              accent="blue"
            />
            <StatCard
              title="Visiteurs uniques (jour)"
              value={String(summary.uniqueToday)}
              icon={Users}
              accent="orange"
            />
            <StatCard
              title="Vues (30 jours)"
              value={String(summary.monthViews)}
              icon={TrendingUp}
              accent="blue"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <SimpleBarChart
              title="Visites par jour (14 derniers jours)"
              data={summary.viewsByDay.map((d) => ({
                label: d.label,
                value: d.views,
              }))}
            />
            <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
              <h3 className="flex items-center gap-2 font-display font-bold text-[#111827]">
                <Monitor className="h-5 w-5 text-[#1E3A5F]" />
                En ligne maintenant
              </h3>
              {liveDetail.length === 0 ? (
                <p className="mt-4 text-sm text-[#6B7280]">
                  Aucun visiteur actif (ouvrez le site dans un autre onglet pour tester).
                </p>
              ) : (
                <ul className="mt-4 space-y-2">
                  {liveDetail.map((v) => (
                    <li
                      key={v.sessionId}
                      className="flex items-center justify-between rounded-lg bg-[#F9FAFB] px-3 py-2 text-sm"
                    >
                      <span className="font-medium">{pageLabel(v.path)}</span>
                      <span className="text-xs text-[#6B7280]">
                        {new Date(v.lastSeen).toLocaleTimeString("fr-FR")}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
            <h3 className="font-display font-bold text-[#111827]">Pages les plus consultées</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b text-xs font-semibold uppercase text-[#6B7280]">
                    <th className="pb-3 pr-4">Page</th>
                    <th className="pb-3 pr-4">Chemin</th>
                    <th className="pb-3 text-right">Vues (30 j)</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.topPages.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-8 text-center text-[#6B7280]">
                        Aucune donnée pour le moment.
                      </td>
                    </tr>
                  ) : (
                    summary.topPages.map((row) => (
                      <tr key={row.path} className="border-b border-gray-50">
                        <td className="py-3 pr-4 font-medium">{pageLabel(row.path)}</td>
                        <td className="py-3 pr-4 font-mono text-xs text-[#6B7280]">
                          {row.path}
                        </td>
                        <td className="py-3 text-right font-semibold">{row.views}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-[#6B7280]">
              Total enregistré : {summary.totalViews} vues · Semaine : {summary.weekViews}
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => {
                if (window.confirm("Effacer toutes les statistiques de visites ?")) {
                  clearAnalytics();
                  refresh();
                  toast({ title: "Statistiques effacées" });
                }
              }}
            >
              Réinitialiser les statistiques
            </Button>
          </div>
        </>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6 rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm lg:col-span-2">
            <h3 className="font-display text-lg font-bold">Page d&apos;accueil & bandeau</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Titre hero</label>
                <Input
                  value={settings.heroTitle}
                  onChange={(e) =>
                    setSettings({ ...settings, heroTitle: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Prochaine rentrée</label>
                <Input
                  value={settings.nextIntake}
                  onChange={(e) =>
                    setSettings({ ...settings, nextIntake: e.target.value })
                  }
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Sous-titre hero</label>
              <Textarea
                value={settings.heroSubtitle}
                onChange={(e) =>
                  setSettings({ ...settings, heroSubtitle: e.target.value })
                }
                rows={3}
              />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={settings.bannerEnabled}
                onChange={(e) =>
                  setSettings({ ...settings, bannerEnabled: e.target.checked })
                }
                className="h-4 w-4 rounded"
              />
              Afficher le bandeau d&apos;annonce en haut du site
            </label>
            {settings.bannerEnabled && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Texte du bandeau</label>
                  <Input
                    value={settings.bannerText}
                    onChange={(e) =>
                      setSettings({ ...settings, bannerText: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Lien du bandeau</label>
                  <Input
                    value={settings.bannerLink}
                    onChange={(e) =>
                      setSettings({ ...settings, bannerLink: e.target.value })
                    }
                    placeholder="/inscription"
                  />
                </div>
              </div>
            )}
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={settings.showWhatsAppFloat}
                onChange={(e) =>
                  setSettings({ ...settings, showWhatsAppFloat: e.target.checked })
                }
                className="h-4 w-4 rounded"
              />
              Afficher le bouton WhatsApp flottant
            </label>
          </div>

          <div className="space-y-4 rounded-2xl border border-amber-200/60 bg-amber-50/40 p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold text-amber-900">Maintenance</h3>
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) =>
                  setSettings({ ...settings, maintenanceMode: e.target.checked })
                }
                className="h-4 w-4 rounded"
              />
              Activer le mode maintenance (site public inaccessible)
            </label>
            <Textarea
              value={settings.maintenanceMessage}
              onChange={(e) =>
                setSettings({ ...settings, maintenanceMessage: e.target.value })
              }
              rows={3}
            />
          </div>

          <div className="space-y-4 rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm">
            <h3 className="font-display text-lg font-bold">Pages du menu</h3>
            <p className="text-sm text-[#6B7280]">
              Masquez temporairement des sections du site public.
            </p>
            {(
              Object.entries(settings.pagesVisibility) as [
                keyof SitePublicSettings["pagesVisibility"],
                boolean,
              ][]
            ).map(([key, visible]) => (
              <label key={key} className="flex items-center justify-between rounded-lg border border-gray-100 px-4 py-3">
                <span className="capitalize font-medium">{key}</span>
                <input
                  type="checkbox"
                  checked={visible}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      pagesVisibility: {
                        ...settings.pagesVisibility,
                        [key]: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 rounded"
                />
              </label>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-2">
            <Button variant="accent" className="gap-2" onClick={handleSaveSettings}>
              <Save className="h-4 w-4" />
              Enregistrer les modifications
            </Button>
            <Button variant="outline" onClick={handleResetSettings}>
              Réinitialiser
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
