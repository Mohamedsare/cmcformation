import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { SectionReveal } from "@/components/motion/section-reveal";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export function ContactCta() {
  return (
    <section className="bg-[#F9FAFB] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm sm:rounded-3xl">
            <div className="flex flex-col lg:grid lg:grid-cols-2 lg:items-center">
              {/* Infos — toujours en premier sur mobile */}
              <div className="p-4 sm:p-6 lg:p-7">
                <h2 className="font-display text-xl font-bold text-[#111827] sm:text-2xl">
                  Contact rapide
                </h2>
                <p className="mt-2 text-xs leading-snug text-[#6B7280] sm:text-sm">
                  {siteConfig.address}
                </p>
                <ul className="mt-3 space-y-2 sm:mt-4">
                  <li>
                    <a
                      href={`tel:${siteConfig.phones[0].replace(/\s/g, "")}`}
                      className="flex min-h-10 items-center gap-2.5 text-[#111827] active:text-[#1E3A5F]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/10">
                        <Phone className="h-4 w-4 text-[#F97316]" />
                      </span>
                      <span className="text-sm font-medium">{siteConfig.phones[0]}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex min-h-10 items-center gap-2.5 break-all text-[#111827] active:text-[#1E3A5F]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/10">
                        <Mail className="h-4 w-4 text-[#F97316]" />
                      </span>
                      <span className="text-sm font-medium">{siteConfig.email}</span>
                    </a>
                  </li>
                  <li className="flex min-h-10 items-center gap-2.5 text-[#111827]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/10">
                      <MapPin className="h-4 w-4 text-[#F97316]" />
                    </span>
                    <span className="text-sm font-medium">{siteConfig.location}</span>
                  </li>
                </ul>
              </div>

              <Separator className="lg:hidden" />

              {/* Actions — pleine largeur mobile, colonne droite desktop */}
              <div className="flex flex-col gap-2 bg-[#F9FAFB] p-4 sm:gap-2.5 sm:p-6 lg:mx-auto lg:max-w-sm lg:justify-center lg:bg-transparent lg:p-7">
                <Button size="lg" variant="whatsapp" className="h-11 w-full" asChild>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="h-5 w-5" />
                    WhatsApp
                  </a>
                </Button>
                <Button size="lg" className="h-11 w-full" asChild>
                  <Link href="/contact">Page contact</Link>
                </Button>
                <Button size="lg" variant="accent" className="h-11 w-full" asChild>
                  <Link href="/inscription">S&apos;inscrire</Link>
                </Button>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
