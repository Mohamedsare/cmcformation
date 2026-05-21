"use client";

import { BackToTop } from "@/components/shared/back-to-top";
import { WhatsAppFloat } from "@/components/shared/whatsapp-float";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { AnalyticsTracker } from "@/components/public/analytics-tracker";
import { PublicSiteChrome } from "@/components/public/public-site-chrome";
import { useSitePublicSettings } from "@/hooks/use-site-public-settings";

export function PublicLayoutShell({ children }: { children: React.ReactNode }) {
  const settings = useSitePublicSettings();

  return (
    <div className="flex min-h-screen flex-col">
      <AnalyticsTracker />
      <PublicSiteChrome>
        <Header />
        <main className="flex-1 overflow-x-hidden">{children}</main>
        <Footer />
        {settings.showWhatsAppFloat && <WhatsAppFloat />}
        <BackToTop />
      </PublicSiteChrome>
    </div>
  );
}
