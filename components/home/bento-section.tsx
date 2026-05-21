"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, GraduationCap, Wallet } from "lucide-react";
import { SectionReveal } from "@/components/motion/section-reveal";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { formatFCFA } from "@/lib/utils";

export function BentoSection() {
  return (
    <section className="relative -mt-10 pb-12 sm:-mt-12 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
          <SectionReveal className="sm:col-span-2 lg:row-span-2">
            <Link
              href="/formations"
              className="card-shine group relative flex h-full min-h-[280px] overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-xl transition-transform hover:-translate-y-1"
            >
              <Image
                src={siteConfig.heroImage}
                alt="Apprenants CMC Formation"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A5F] via-[#1E3A5F]/40 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-8 text-white">
                <GraduationCap className="h-10 w-10 text-[#F97316]" />
                <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                  +20 filières professionnelles
                </h3>
                <p className="mt-2 max-w-md text-white/80">
                  Mines, électricité, engins lourds, commerce, HSE…
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F97316]">
                  Explorer les formations →
                </span>
              </div>
            </Link>
          </SectionReveal>

          <SectionReveal delay={0.05}>
            <div className="flex h-full min-h-[140px] flex-col justify-between rounded-3xl border border-[#F97316]/20 bg-gradient-to-br from-[#F97316] to-[#ea580c] p-6 text-white shadow-lg">
              <Wallet className="h-8 w-8" />
              <div>
                <p className="text-sm font-medium text-white/80">Inscription</p>
                <p className="font-display text-3xl font-bold">{formatFCFA(25000)}</p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="flex h-full min-h-[140px] flex-col justify-between rounded-3xl border border-[#1E3A5F]/20 bg-[#1E3A5F] p-6 text-white shadow-lg">
              <Calendar className="h-8 w-8 text-[#F97316]" />
              <div>
                <p className="text-sm text-white/70">Durée</p>
                <p className="font-display text-2xl font-bold">04 – 12 mois</p>
                <p className="mt-1 text-xs text-white/60">Paiement par tranches</p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.15} className="sm:col-span-2">
            <div className="flex h-full min-h-[140px] flex-col justify-between gap-4 rounded-3xl border border-gray-200 bg-white p-6 shadow-lg sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-lg font-bold text-[#111827]">
                  {siteConfig.nextIntake}
                </p>
                <p className="mt-1 text-sm text-[#6B7280]">{siteConfig.openingHours}</p>
              </div>
              <Button variant="whatsapp" asChild>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-4 w-4" />
                  Nous contacter
                </a>
              </Button>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
