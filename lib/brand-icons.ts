import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

/** Chemins des icônes dérivées du logo (générées par `npm run generate:icons`) */
export const brandIconPaths = {
  logo: siteConfig.logo,
  favicon32: "/brand/icon-32.png",
  favicon192: "/brand/icon-192.png",
  apple180: "/brand/apple-icon-180.png",
} as const;

export const brandIcons: NonNullable<Metadata["icons"]> = {
  icon: [
    { url: brandIconPaths.favicon32, sizes: "32x32", type: "image/png" },
    { url: brandIconPaths.favicon192, sizes: "192x192", type: "image/png" },
  ],
  shortcut: [{ url: brandIconPaths.favicon32, type: "image/png" }],
  apple: [
    { url: brandIconPaths.apple180, sizes: "180x180", type: "image/png" },
  ],
  other: [
    {
      rel: "mask-icon",
      url: brandIconPaths.favicon192,
      color: "#1E3A5F",
    },
  ],
};

export const brandManifestIcons = [
  {
    src: brandIconPaths.favicon192,
    sizes: "192x192",
    type: "image/png" as const,
    purpose: "any" as const,
  },
  {
    src: brandIconPaths.apple180,
    sizes: "180x180",
    type: "image/png" as const,
    purpose: "any" as const,
  },
  {
    src: brandIconPaths.logo,
    sizes: "512x512",
    type: "image/png" as const,
    purpose: "maskable" as const,
  },
];
