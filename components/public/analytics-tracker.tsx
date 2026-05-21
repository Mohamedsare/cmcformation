"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { heartbeat, trackPageView } from "@/lib/site-public/analytics";

export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    trackPageView(pathname, document.referrer || undefined);
  }, [pathname]);

  useEffect(() => {
    const id = setInterval(() => heartbeat(pathname), 25_000);
    return () => clearInterval(id);
  }, [pathname]);

  return null;
}
