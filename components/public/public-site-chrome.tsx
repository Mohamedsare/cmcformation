"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, X } from "lucide-react";
import { getSitePublicSettings } from "@/lib/site-public/site-settings";
import type { SitePublicSettings } from "@/lib/site-public/types";

export function PublicSiteChrome({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SitePublicSettings | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  useEffect(() => {
    setSettings(getSitePublicSettings());
    const refresh = () => setSettings(getSitePublicSettings());
    window.addEventListener("storage", refresh);
    window.addEventListener("cmc-site-settings-updated", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("cmc-site-settings-updated", refresh);
    };
  }, []);

  if (!settings) return <>{children}</>;

  if (settings.maintenanceMode) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
        <AlertTriangle className="mb-4 h-12 w-12 text-amber-500" />
        <h1 className="font-display text-2xl font-bold text-[#111827]">Site en maintenance</h1>
        <p className="mt-3 max-w-md text-[#6B7280]">{settings.maintenanceMessage}</p>
        <Link
          href="/contact"
          className="mt-6 text-sm font-semibold text-[#1E3A5F] hover:underline"
        >
          Nous contacter
        </Link>
      </div>
    );
  }

  return (
    <>
      {settings.bannerEnabled && !bannerDismissed && (
        <div className="relative bg-gradient-to-r from-[#1E3A5F] to-[#254a73] px-4 py-2.5 text-center text-sm text-white">
          {settings.bannerLink ? (
            <Link href={settings.bannerLink} className="font-medium hover:underline">
              {settings.bannerText}
            </Link>
          ) : (
            <span>{settings.bannerText}</span>
          )}
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 hover:bg-white/10"
            onClick={() => setBannerDismissed(true)}
            aria-label="Fermer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      {children}
    </>
  );
}
