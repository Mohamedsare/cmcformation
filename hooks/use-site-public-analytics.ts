"use client";

import { useEffect, useState } from "react";
import { getAnalyticsSummary } from "@/lib/site-public/analytics";
import type { AnalyticsSummary } from "@/lib/site-public/types";

const EMPTY: AnalyticsSummary = {
  todayViews: 0,
  yesterdayViews: 0,
  weekViews: 0,
  monthViews: 0,
  totalViews: 0,
  uniqueToday: 0,
  liveVisitors: 0,
  topPages: [],
  viewsByDay: [],
};

export function useSitePublicAnalytics(refreshMs = 5000) {
  const [summary, setSummary] = useState<AnalyticsSummary>(EMPTY);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  function refresh() {
    setSummary(getAnalyticsSummary());
    setLastUpdate(new Date());
  }

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, refreshMs);
    return () => clearInterval(id);
  }, [refreshMs]);

  return { summary, lastUpdate, refresh };
}
