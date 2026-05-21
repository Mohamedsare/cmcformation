import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { defaultMetadata, siteConfig } from "@/data/site";
import { brandIconPaths, brandIcons } from "@/lib/brand-icons";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1E3A5F",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: defaultMetadata.title,
  description: defaultMetadata.description,
  keywords: defaultMetadata.keywords,
  icons: brandIcons,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "fr_BF",
    siteName: siteConfig.name,
    title: defaultMetadata.title,
    description: defaultMetadata.description,
    images: [
      { url: siteConfig.heroImage, alt: siteConfig.name, width: 1200, height: 630 },
      { url: brandIconPaths.favicon192, alt: `Logo ${siteConfig.name}`, width: 192, height: 192 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultMetadata.title,
    description: defaultMetadata.description,
    images: [siteConfig.heroImage, brandIconPaths.favicon192],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden bg-[#F9FAFB] text-[#111827]">
        {children}
      </body>
    </html>
  );
}
