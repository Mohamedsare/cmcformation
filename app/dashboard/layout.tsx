import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardProviders } from "@/components/dashboard/providers";

export const metadata: Metadata = {
  title: "Administration | CMC Formation ERP",
  description: "Tableau de bord d'administration CMC Formation Koudougou",
  robots: { index: false, follow: false },
};

export default function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardProviders>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#f1f5f9] text-sm text-[#6B7280]">
            Chargement du tableau de bord…
          </div>
        }
      >
        {children}
      </Suspense>
    </DashboardProviders>
  );
}
