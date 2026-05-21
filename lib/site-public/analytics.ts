import type { ActiveVisitor, AnalyticsStore, AnalyticsSummary, PageViewEvent } from "./types";

const ANALYTICS_KEY = "cmc_site_analytics_v1";
const PRESENCE_KEY = "cmc_site_presence_v1";
const SESSION_KEY = "cmc_visitor_session";
const PRESENCE_TTL_MS = 90_000;

function dayKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function loadStore(): AnalyticsStore {
  if (typeof window === "undefined") {
    return { pageViews: [] };
  }
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    if (!raw) return { pageViews: [], seeded: false };
    return JSON.parse(raw) as AnalyticsStore;
  } catch {
    return { pageViews: [] };
  }
}

function saveStore(store: AnalyticsStore): void {
  if (typeof window === "undefined") return;
  const trimmed = {
    ...store,
    pageViews: store.pageViews.slice(-5000),
  };
  localStorage.setItem(ANALYTICS_KEY, JSON.stringify(trimmed));
}

function loadPresence(): ActiveVisitor[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(PRESENCE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ActiveVisitor[];
  } catch {
    return [];
  }
}

function savePresence(list: ActiveVisitor[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PRESENCE_KEY, JSON.stringify(list));
}

export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = `vis-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

/** Enregistre une vue de page (site public) */
export function trackPageView(path: string, referrer?: string): void {
  if (typeof window === "undefined") return;
  const store = loadStore();
  const event: PageViewEvent = {
    id: `pv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    path,
    at: new Date().toISOString(),
    sessionId: getOrCreateSessionId(),
    referrer: referrer || undefined,
  };
  store.pageViews.push(event);
  saveStore(store);
  heartbeat(path);
}

/** Signal temps réel — visiteur actif sur le site */
export function heartbeat(path: string): void {
  if (typeof window === "undefined") return;
  const now = Date.now();
  const sessionId = getOrCreateSessionId();
  const all = loadPresence().filter((v) => now - v.lastSeen < PRESENCE_TTL_MS);
  const idx = all.findIndex((v) => v.sessionId === sessionId);
  const entry: ActiveVisitor = { sessionId, path, lastSeen: now };
  if (idx >= 0) all[idx] = entry;
  else all.push(entry);
  savePresence(all);
}

function getLiveVisitorsCount(): number {
  const now = Date.now();
  return loadPresence().filter((v) => now - v.lastSeen < PRESENCE_TTL_MS).length;
}

function seedDemoData(): AnalyticsStore {
  const paths = [
    "/",
    "/formations",
    "/formations/electricite-batiment",
    "/inscription",
    "/contact",
    "/a-propos",
    "/faq",
    "/galerie",
  ];
  const views: PageViewEvent[] = [];
  const now = new Date();
  for (let d = 13; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const count = 8 + Math.floor(Math.random() * 25);
    for (let i = 0; i < count; i++) {
      const at = new Date(date);
      at.setHours(8 + Math.floor(Math.random() * 10), Math.floor(Math.random() * 60));
      views.push({
        id: `seed-${d}-${i}`,
        path: paths[Math.floor(Math.random() * paths.length)]!,
        at: at.toISOString(),
        sessionId: `seed-session-${d}-${i % 5}`,
      });
    }
  }
  return { pageViews: views, seeded: true };
}

export function ensureAnalyticsSeeded(): void {
  const store = loadStore();
  if (store.pageViews.length === 0 && !store.seeded) {
    const seeded = seedDemoData();
    saveStore(seeded);
  }
}

export function getAnalyticsSummary(): AnalyticsSummary {
  ensureAnalyticsSeeded();
  const store = loadStore();
  const views = store.pageViews;
  const now = new Date();
  const today = dayKey(now);
  const yesterdayDate = new Date(now);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = dayKey(yesterdayDate);

  const weekAgo = new Date(now);
  weekAgo.setDate(weekAgo.getDate() - 7);
  const monthAgo = new Date(now);
  monthAgo.setDate(monthAgo.getDate() - 30);

  const todayViews = views.filter((v) => v.at.slice(0, 10) === today);
  const yesterdayViews = views.filter((v) => v.at.slice(0, 10) === yesterday);
  const weekViews = views.filter((v) => new Date(v.at) >= weekAgo);
  const monthViews = views.filter((v) => new Date(v.at) >= monthAgo);

  const uniqueToday = new Set(todayViews.map((v) => v.sessionId)).size;

  const byPath = new Map<string, number>();
  monthViews.forEach((v) => {
    byPath.set(v.path, (byPath.get(v.path) ?? 0) + 1);
  });
  const topPages = [...byPath.entries()]
    .map(([path, count]) => ({ path, views: count }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  const viewsByDay: AnalyticsSummary["viewsByDay"] = [];
  for (let d = 13; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const key = dayKey(date);
    const count = views.filter((v) => v.at.slice(0, 10) === key).length;
    viewsByDay.push({
      date: key,
      label: date.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" }),
      views: count,
    });
  }

  return {
    todayViews: todayViews.length,
    yesterdayViews: yesterdayViews.length,
    weekViews: weekViews.length,
    monthViews: monthViews.length,
    totalViews: views.length,
    uniqueToday,
    liveVisitors: getLiveVisitorsCount(),
    topPages,
    viewsByDay,
  };
}

export function getLiveVisitorsDetail(): ActiveVisitor[] {
  const now = Date.now();
  return loadPresence().filter((v) => now - v.lastSeen < PRESENCE_TTL_MS);
}

export function clearAnalytics(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ANALYTICS_KEY);
}
