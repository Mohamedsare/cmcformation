import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Wallet } from "lucide-react";
import { FormationDetailContent } from "@/components/formation/formation-detail-content";
import { FormationMobileCta } from "@/components/formation/formation-mobile-cta";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { FormationCard } from "@/components/shared/formation-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  formations,
  getFormationBySlug,
  getSimilarFormations,
} from "@/data/formations";
import { inscriptionMessage, whatsappLink } from "@/lib/whatsapp";
import { formatFCFA } from "@/lib/utils";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return formations.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const formation = getFormationBySlug(slug);
  if (!formation) return { title: "Formation introuvable" };
  return {
    title: `${formation.name} | CMC Formation Koudougou`,
    description: formation.description,
  };
}

export default async function FormationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const formation = getFormationBySlug(slug);
  if (!formation) notFound();

  const similar = getSimilarFormations(formation);
  const waMsg = inscriptionMessage(formation.name);

  return (
    <div className="has-mobile-cta">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1E3A5F] to-[#111827] py-10 text-white sm:py-16 lg:py-20">
        {formation.image && (
          <div className="absolute inset-0 opacity-20">
            <Image src={formation.image} alt="" fill className="object-cover" />
          </div>
        )}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/formations"
            className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur active:bg-white/20 sm:mb-6"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            Retour
          </Link>
          <Badge className="mb-3 border-[#F97316]/30 bg-[#F97316]/20 text-[#F97316] sm:mb-4">
            {formation.domain}
          </Badge>
          <h1 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
            {formation.name}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-white/85 sm:mt-4 sm:text-lg">
            {formation.description}
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:grid lg:grid-cols-3 lg:gap-10 lg:px-8">
          {/* Prix en premier sur mobile */}
          <div className="order-1 lg:order-2">
            <Card className="overflow-hidden rounded-2xl border-gray-200/80 shadow-lg sm:rounded-3xl lg:sticky lg:top-24 lg:shadow-xl">
              <div className="bg-gradient-to-br from-[#1E3A5F] to-[#2d5a87] p-5 text-white sm:p-6">
                <p className="text-sm text-white/70">Investissement formation</p>
                <p className="font-display mt-1 text-2xl font-bold sm:text-3xl">
                  {formatFCFA(formation.cost)}
                </p>
              </div>
              <CardContent className="space-y-3 p-4 sm:space-y-4 sm:p-6">
                <p className="flex items-center gap-2 text-sm">
                  <Clock className="h-5 w-5 shrink-0 text-[#1E3A5F]" />
                  {formation.duration}
                </p>
                <p className="flex items-center gap-2 text-sm">
                  <Wallet className="h-5 w-5 shrink-0 text-[#F97316]" />
                  Inscription : {formatFCFA(formation.inscription)}
                </p>
                <Separator />
                <p className="text-xs font-semibold uppercase text-[#6B7280]">
                  Tranches
                </p>
                {formation.tranches.map((t, i) => (
                  <div
                    key={i}
                    className="flex justify-between rounded-lg bg-[#F9FAFB] px-3 py-2.5 text-sm"
                  >
                    <span>Tranche {i + 1}</span>
                    <span className="font-semibold">{formatFCFA(t)}</span>
                  </div>
                ))}
                <div className="hidden flex-col gap-2 pt-2 lg:flex">
                  <Button variant="accent" size="lg" className="w-full" asChild>
                    <Link href="/inscription">Demander une inscription</Link>
                  </Button>
                  <Button variant="whatsapp" size="lg" className="w-full" asChild>
                    <a
                      href={whatsappLink(waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="order-2 space-y-6 sm:space-y-8 lg:order-1 lg:col-span-2">
            {formation.image && (
              <div className="relative aspect-video overflow-hidden rounded-2xl shadow-lg sm:rounded-3xl sm:shadow-xl">
                <Image
                  src={formation.image}
                  alt={formation.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
            )}
            <FormationDetailContent formation={formation} />
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="border-t border-gray-200 bg-[#F9FAFB] py-10 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display mb-6 text-xl font-bold sm:mb-10 sm:text-2xl lg:text-3xl">
              Formations similaires
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
              {similar.map((f) => (
                <FormationCard key={f.slug} formation={f} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FormationMobileCta formationName={formation.name} cost={formation.cost} />
    </div>
  );
}
