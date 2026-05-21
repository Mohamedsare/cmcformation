import { navLinks } from "@/data/site";
import type { SitePublicSettings } from "./types";

const VISIBILITY_BY_HREF: Partial<
  Record<string, keyof SitePublicSettings["pagesVisibility"]>
> = {
  "/formations": "formations",
  "/inscription": "inscription",
  "/galerie": "galerie",
  "/faq": "faq",
  "/contact": "contact",
};

export function getVisibleNavLinks(settings: SitePublicSettings) {
  return navLinks.filter((link) => {
    const key = VISIBILITY_BY_HREF[link.href];
    if (!key) return true;
    return settings.pagesVisibility[key];
  });
}
