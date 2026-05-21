"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/data/site";
import { useSitePublicSettings } from "@/hooks/use-site-public-settings";
import { getVisibleNavLinks } from "@/lib/site-public/nav-filter";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const settings = useSitePublicSettings();
  const visibleLinks = getVisibleNavLinks(settings);
  const showInscription = settings.pagesVisibility.inscription;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-all duration-300",
        scrolled
          ? "border-gray-200/80 bg-white/98 shadow-sm backdrop-blur-lg"
          : "border-transparent bg-white/95 backdrop-blur-md"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all sm:px-6 lg:px-8",
          scrolled ? "h-16" : "h-[4.5rem] sm:h-20"
        )}
      >
        <Link href="/" className="flex items-center gap-0.5 sm:gap-1">
          <span
            className={cn(
              "relative block shrink-0 overflow-hidden rounded-lg transition-all",
              scrolled ? "h-11 w-11 sm:h-12 sm:w-12" : "h-14 w-14 sm:h-16 sm:w-16"
            )}
          >
            <Image
              src={siteConfig.logo}
              alt="Logo CMC Formation Koudougou"
              fill
              className="object-cover object-center"
              priority
              sizes="64px"
            />
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold leading-tight text-[#1E3A5F]">
              CMC Formation
            </p>
            <p className="truncate text-xs text-[#6B7280]">Koudougou</p>
          </div>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {visibleLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-[#1E3A5F]/5 hover:text-[#1E3A5F]",
                pathname === link.href
                  ? "bg-[#1E3A5F]/10 text-[#1E3A5F]"
                  : "text-[#6B7280]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {showInscription && (
            <Button variant="accent" size="sm" className="hidden sm:inline-flex" asChild>
              <Link href="/inscription">S&apos;inscrire</Link>
            </Button>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Menu"
                className="h-11 w-11 shrink-0"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex items-center gap-2 border-b border-gray-100 pb-6">
                <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={siteConfig.logo}
                    alt="CMC Formation Koudougou"
                    fill
                    className="object-cover object-center"
                    sizes="48px"
                  />
                </span>
                <div>
                  <p className="font-display font-bold text-[#1E3A5F]">CMC Formation</p>
                  <p className="text-xs text-[#6B7280]">Koudougou</p>
                </div>
              </div>
              <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
              <SheetDescription className="sr-only">
                Liens principaux du site CMC Formation Koudougou
              </SheetDescription>
              <div className="mt-6 flex flex-col gap-1">
                {visibleLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3.5 text-base font-medium transition-colors",
                      pathname === link.href
                        ? "bg-[#1E3A5F] text-white"
                        : "text-[#111827] hover:bg-gray-100"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                {showInscription && (
                  <Button variant="accent" size="lg" className="mt-6" asChild>
                    <Link href="/inscription" onClick={() => setOpen(false)}>
                      S&apos;inscrire
                    </Link>
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
