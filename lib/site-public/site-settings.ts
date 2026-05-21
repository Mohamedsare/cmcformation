import { siteConfig } from "@/data/site";
import type { SitePublicSettings } from "./types";

const SETTINGS_KEY = "cmc_site_public_settings_v1";

export const DEFAULT_SITE_PUBLIC_SETTINGS: SitePublicSettings = {
  maintenanceMode: false,
  maintenanceMessage:
    "Le site est en maintenance. Contactez-nous par WhatsApp pour toute urgence.",
  bannerEnabled: false,
  bannerText: siteConfig.nextIntake,
  bannerLink: "/inscription",
  heroTitle: "Formez-vous aux métiers qui recrutent au Burkina Faso",
  heroSubtitle:
    "Mines, BTP, industrie, commerce, électricité, engins lourds — CMC Formation vous accompagne vers l'insertion professionnelle.",
  nextIntake: siteConfig.nextIntake,
  showWhatsAppFloat: true,
  homeStats: [
    { icon: "graduation", value: 20, suffix: "+", prefix: "", label: "filières professionnelles" },
    { icon: "calendar", value: 12, suffix: "", prefix: "04 – ", label: "mois max de formation" },
    { icon: "award", value: 2022, suffix: "", prefix: "", label: "année d'agrément officiel" },
    { icon: "credit", value: 4, suffix: "", prefix: "Jusqu'à ", label: "tranches de paiement possibles" },
  ],
  pagesVisibility: {
    formations: true,
    inscription: true,
    galerie: true,
    faq: true,
    contact: true,
  },
};

export function getSitePublicSettings(): SitePublicSettings {
  if (typeof window === "undefined") return DEFAULT_SITE_PUBLIC_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SITE_PUBLIC_SETTINGS };
    return { ...DEFAULT_SITE_PUBLIC_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SITE_PUBLIC_SETTINGS };
  }
}

export function saveSitePublicSettings(settings: SitePublicSettings): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function resetSitePublicSettings(): SitePublicSettings {
  saveSitePublicSettings(DEFAULT_SITE_PUBLIC_SETTINGS);
  return DEFAULT_SITE_PUBLIC_SETTINGS;
}
