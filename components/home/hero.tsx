"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { AgrementBadge } from "@/components/shared/agrement-badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { useSitePublicSettings } from "@/hooks/use-site-public-settings";
import { whatsappLink } from "@/lib/whatsapp";

export function Hero() {
  const settings = useSitePublicSettings();
  return (
    <section className="relative min-h-[85svh] overflow-hidden sm:min-h-[92vh]">
      <Image
        src={siteConfig.buildingImage}
        alt="CMC Formation Koudougou"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#111827]/95 via-[#1E3A5F]/90 to-[#1E3A5F]/75 sm:bg-gradient-to-r sm:from-[#111827]/95 sm:via-[#1E3A5F]/85 sm:to-[#1E3A5F]/60" />

      <div className="relative mx-auto flex min-h-[85svh] max-w-7xl flex-col justify-center px-4 py-20 sm:min-h-[92vh] sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-3xl"
        >
          <div className="mb-5 flex w-full flex-col gap-2 sm:mb-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <AgrementBadge variant="dark" className="w-full max-w-full sm:w-auto" />
            <span className="glass inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-2 text-xs text-white/90 sm:px-4 sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-[#F97316]" />
              {siteConfig.location}
            </span>
          </div>

          <h1 className="font-display text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-white min-[400px]:text-3xl sm:text-4xl lg:text-5xl xl:text-6xl">
            {settings.heroTitle.includes("recrutent") ? (
              <>
                {settings.heroTitle.split("recrutent")[0]}
                <span className="text-gradient">recrutent</span>
                {settings.heroTitle.split("recrutent")[1]}
              </>
            ) : (
              settings.heroTitle
            )}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-white/80 sm:mt-6 sm:text-lg lg:text-xl">
            {settings.heroSubtitle}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
            <Button size="lg" className="h-12 w-full text-base shadow-xl sm:h-14 sm:w-auto sm:px-8" asChild>
              <Link href="/formations">
                Voir les formations
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="whatsapp"
              size="lg"
              className="h-12 w-full text-base shadow-xl sm:h-14 sm:w-auto sm:px-8"
              asChild
            >
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp
              </a>
            </Button>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-white/60 sm:mt-6 sm:text-sm">
            Inscription dès 25 000 FCFA · 04 à 12 mois · Paiement par tranches
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#F9FAFB] to-transparent sm:h-24" />
    </section>
  );
}
