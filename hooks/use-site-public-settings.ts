"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_SITE_PUBLIC_SETTINGS,
  getSitePublicSettings,
} from "@/lib/site-public/site-settings";
import type { SitePublicSettings } from "@/lib/site-public/types";

const SETTINGS_EVENT = "cmc-site-settings-updated";

export function dispatchSiteSettingsUpdated() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(SETTINGS_EVENT));
}

export function useSitePublicSettings() {
  const [settings, setSettings] = useState<SitePublicSettings>(
    DEFAULT_SITE_PUBLIC_SETTINGS
  );

  useEffect(() => {
    setSettings(getSitePublicSettings());
    const refresh = () => setSettings(getSitePublicSettings());
    window.addEventListener("storage", refresh);
    window.addEventListener(SETTINGS_EVENT, refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener(SETTINGS_EVENT, refresh);
    };
  }, []);

  return settings;
}
