"use client";

import Image from "next/image";
import { Award } from "lucide-react";
import {
  type CertificateData,
  formatCertDate,
  getCertificateIssuer,
} from "@/lib/certificate";
import { cn } from "@/lib/utils";

interface CertificateDocumentProps {
  certificate: CertificateData;
  className?: string;
}

export function CertificateDocument({ certificate, className }: CertificateDocumentProps) {
  const issuer = getCertificateIssuer();

  return (
    <article
      id="cmc-certificate-document"
      className={cn(
        "certificate-document relative mx-auto aspect-[297/210] w-full max-w-[297mm] overflow-hidden bg-[#fffef8] text-[#1a1a2e] shadow-2xl",
        className
      )}
    >
      {/* Bordure décorative */}
      <div className="absolute inset-3 rounded-sm border-4 border-[#1E3A5F] sm:inset-4" />
      <div className="absolute inset-5 rounded-sm border border-[#C9A227]/60 sm:inset-6" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#f8f4e8_0%,_#fffef8_50%)]" />

      <div className="relative flex h-full flex-col px-6 py-8 sm:px-12 sm:py-10">
        {/* En-tête */}
        <div className="flex items-start justify-between gap-4 border-b border-[#1E3A5F]/20 pb-6">
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-14 overflow-hidden rounded-lg ring-2 ring-[#C9A227]/50 sm:h-16 sm:w-16">
              <Image src={issuer.logo} alt="" fill className="object-cover" sizes="64px" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[#1E3A5F] sm:text-base">
                {issuer.name}
              </p>
              <p className="text-[9px] text-[#6B7280] sm:text-[10px]">{issuer.legalName}</p>
              <p className="text-[9px] font-medium text-[#C9A227]">
                Agrément n° {issuer.agrement}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-mono text-[10px] text-[#6B7280]">{certificate.certificateNumber}</p>
            <p className="mt-0.5 text-[9px] text-[#9CA3AF]">
              Vérif. {certificate.verificationCode}
            </p>
          </div>
        </div>

        {/* Titre */}
        <div className="flex flex-1 flex-col items-center justify-center py-6 text-center sm:py-8">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#C9A227] to-[#E8C547] shadow-lg sm:h-20 sm:w-20">
            <Award className="h-8 w-8 text-white sm:h-10 sm:w-10" />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#C9A227] sm:text-xs">
            République du Burkina Faso
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1E3A5F] sm:text-4xl">
            CERTIFICAT
          </h1>
          <p className="mt-1 font-display text-lg font-semibold text-[#F97316] sm:text-2xl">
            de Formation Professionnelle
          </p>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Le Centre des Métiers des Mines et du Commerce certifie que
          </p>

          <p className="mt-4 font-display text-2xl font-bold text-[#1E3A5F] sm:text-4xl">
            {certificate.apprenantName}
          </p>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#374151] sm:text-base">
            a suivi avec assiduité la formation professionnelle intitulée
          </p>
          <p className="mt-2 font-display text-lg font-bold text-[#111827] sm:text-2xl">
            « {certificate.formation} »
          </p>
          <p className="mt-2 text-sm text-[#6B7280]">
            Domaine : {certificate.domain} · Niveau : {certificate.level}
          </p>

          <div className="mt-6 grid gap-2 text-sm text-[#4B5563] sm:grid-cols-3 sm:gap-6">
            <div>
              <span className="block text-[10px] font-bold uppercase text-[#9CA3AF]">
                Période
              </span>
              {formatCertDate(certificate.sessionStart)} — {formatCertDate(certificate.sessionEnd)}
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-[#9CA3AF]">
                Durée
              </span>
              {certificate.duration}
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase text-[#9CA3AF]">
                Mention
              </span>
              <span className="font-bold text-[#C9A227]">{certificate.mention}</span>
            </div>
          </div>

          <p className="mt-8 text-sm italic text-[#6B7280]">
            En foi de quoi, le présent certificat est délivré pour servir et valoir ce que de droit.
          </p>
        </div>

        {/* Pied */}
        <div className="flex items-end justify-between gap-6 border-t border-[#1E3A5F]/20 pt-6">
          <div>
            <p className="text-[10px] text-[#6B7280]">Fait à {issuer.location}</p>
            <p className="text-sm font-semibold text-[#111827]">
              Le {formatCertDate(certificate.issueDate)}
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#C9A227] bg-[#1E3A5F]/5 sm:h-16 sm:w-16">
              <span className="font-display text-[8px] font-bold text-[#1E3A5F]">CMC</span>
            </div>
            <p className="mt-1 text-[9px] font-bold uppercase text-[#C9A227]">Cachet officiel</p>
          </div>

          <div className="text-right">
            <div className="mb-1 h-12 w-36 border-b border-[#111827] sm:w-44" />
            <p className="text-xs font-semibold text-[#111827]">{certificate.issuedBy}</p>
            <p className="text-[10px] text-[#6B7280]">Signature & cachet</p>
          </div>
        </div>
      </div>
    </article>
  );
}
