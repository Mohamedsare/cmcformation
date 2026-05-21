"use client";

import { useState, type ReactNode } from "react";
import { Clock, Copy, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { PageHero } from "@/components/shared/page-hero";
import { SectionReveal } from "@/components/motion/section-reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

function ActionCard({
  icon,
  title,
  value,
  href,
  external,
}: {
  icon: ReactNode;
  title: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  const copy = () => navigator.clipboard.writeText(value.replace(/\s/g, ""));

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex min-h-[4.5rem] w-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm active:bg-gray-50 sm:p-5 sm:hover:-translate-y-0.5 sm:hover:shadow-md"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1E3A5F]/10 text-[#1E3A5F]">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase text-[#6B7280]">{title}</p>
        <p className="truncate text-base font-semibold text-[#111827]">{value}</p>
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          copy();
        }}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#6B7280] active:bg-gray-100"
        aria-label="Copier"
      >
        <Copy className="h-4 w-4" />
      </button>
    </a>
  );
}

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        title="Contact"
        subtitle="CMC Formation Koudougou — Nous sommes à votre écoute."
      />
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:gap-6">
            <SectionReveal>
              <ActionCard
                icon={<Phone className="h-5 w-5" />}
                title="Téléphone"
                value={siteConfig.phones[0]}
                href={`tel:${siteConfig.phones[0].replace(/\s/g, "")}`}
              />
            </SectionReveal>
            <SectionReveal delay={0.05}>
              <ActionCard
                icon={<WhatsAppIcon className="h-5 w-5" />}
                title="WhatsApp"
                value={siteConfig.phones[0]}
                href={whatsappLink()}
                external
              />
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <ActionCard
                icon={<Mail className="h-5 w-5" />}
                title="Email"
                value={siteConfig.email}
                href={`mailto:${siteConfig.email}`}
              />
            </SectionReveal>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-10">
            <SectionReveal>
              <Card className="overflow-hidden rounded-2xl border-gray-200/80 shadow-lg sm:rounded-3xl">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <MapPin className="h-5 w-5 shrink-0 text-[#F97316]" />
                    Notre adresse
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 px-4 pb-4 sm:px-6 sm:pb-6">
                  <p className="text-sm leading-relaxed text-[#6B7280] sm:text-base">
                    Koudougou, Quartier Burkina — {siteConfig.address}
                  </p>
                  <p className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <Clock className="h-4 w-4 shrink-0 text-[#1E3A5F]" />
                    {siteConfig.openingHours}
                  </p>
                  <Button variant="outline" className="w-full sm:w-auto" asChild>
                    <a href={siteConfig.mapsLink} target="_blank" rel="noopener noreferrer">
                      Ouvrir dans Google Maps
                    </a>
                  </Button>
                </CardContent>
                <div className="relative aspect-[4/3] w-full min-h-[220px] sm:aspect-video">
                  <iframe
                    title="Carte CMC Formation Koudougou"
                    src={siteConfig.mapsEmbedUrl}
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Card>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <Card className="h-full rounded-2xl border-gray-200/80 shadow-lg sm:rounded-3xl">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="text-lg sm:text-xl">Formulaire de contact</CardTitle>
                </CardHeader>
                <CardContent className="px-4 pb-6 sm:px-6 sm:pb-6">
                  {sent ? (
                    <p className="rounded-2xl bg-[#16A34A]/10 p-6 text-center text-sm font-semibold text-[#15803d] sm:p-8 sm:text-base">
                      Merci ! Nous vous recontacterons rapidement.
                    </p>
                  ) : (
                    <form
                      className="space-y-4"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setSent(true);
                      }}
                    >
                      <Input placeholder="Nom complet" required className="h-12 text-base" />
                      <Input
                        placeholder="Téléphone"
                        required
                        type="tel"
                        inputMode="tel"
                        className="h-12 text-base"
                      />
                      <Input
                        placeholder="Email"
                        type="email"
                        inputMode="email"
                        className="h-12 text-base"
                      />
                      <Textarea
                        placeholder="Votre message"
                        required
                        rows={5}
                        className="min-h-[120px] text-base"
                      />
                      <Button type="submit" variant="accent" size="lg" className="h-12 w-full">
                        Envoyer
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  );
}
