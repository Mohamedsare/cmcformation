import type { MetadataRoute } from "next";
import { defaultMetadata, siteConfig } from "@/data/site";
import { brandManifestIcons } from "@/lib/brand-icons";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.fullName,
    short_name: "CMC Formation",
    description: defaultMetadata.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F9FAFB",
    theme_color: "#1E3A5F",
    lang: "fr",
    icons: brandManifestIcons,
  };
}
