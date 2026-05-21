export interface PageViewEvent {
  id: string;
  path: string;
  at: string;
  sessionId: string;
  referrer?: string;
}

export interface ActiveVisitor {
  sessionId: string;
  path: string;
  lastSeen: number;
}

export interface AnalyticsStore {
  pageViews: PageViewEvent[];
  seeded?: boolean;
}

export interface SiteStatItem {
  icon: "graduation" | "calendar" | "award" | "credit";
  value: number;
  suffix: string;
  prefix: string;
  label: string;
}

export interface SitePublicSettings {
  maintenanceMode: boolean;
  maintenanceMessage: string;
  bannerEnabled: boolean;
  bannerText: string;
  bannerLink: string;
  heroTitle: string;
  heroSubtitle: string;
  nextIntake: string;
  showWhatsAppFloat: boolean;
  homeStats: SiteStatItem[];
  pagesVisibility: {
    formations: boolean;
    inscription: boolean;
    galerie: boolean;
    faq: boolean;
    contact: boolean;
  };
}

export interface AnalyticsSummary {
  todayViews: number;
  yesterdayViews: number;
  weekViews: number;
  monthViews: number;
  totalViews: number;
  uniqueToday: number;
  liveVisitors: number;
  topPages: { path: string; views: number }[];
  viewsByDay: { date: string; label: string; views: number }[];
}
