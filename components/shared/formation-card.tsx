"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Formation } from "@/data/formations";
import { formatFCFA } from "@/lib/utils";

interface FormationCardProps {
  formation: Formation;
}

export function FormationCard({ formation }: FormationCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="card-shine group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-md sm:rounded-3xl sm:hover:shadow-xl"
    >
      <Link
        href={`/formations/${formation.slug}`}
        className="relative block h-40 overflow-hidden sm:h-48"
      >
        {formation.image ? (
          <Image
            src={formation.image}
            alt={formation.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#1E3A5F]/10 to-[#F97316]/10 text-sm text-[#6B7280]">
            Formation professionnelle
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/70 via-transparent to-transparent opacity-80" />
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
          <Badge variant="accent" className="mb-1.5 bg-[#F97316] text-white sm:mb-2">
            {formation.domain}
          </Badge>
          <p className="line-clamp-2 font-display text-base font-bold leading-snug text-white sm:text-lg">
            {formation.name}
          </p>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-col gap-1 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-2">
          <span className="flex items-center gap-1.5 text-[#6B7280]">
            <Clock className="h-4 w-4 shrink-0 text-[#1E3A5F]" />
            {formation.duration}
          </span>
          <span className="font-display text-lg font-bold text-[#F97316] sm:text-xl">
            {formatFCFA(formation.cost)}
          </span>
        </div>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6B7280]">
          <Wallet className="h-3.5 w-3.5 shrink-0" />
          Inscription {formatFCFA(formation.inscription)}
        </p>

        <div className="mt-4 flex flex-col gap-2 pt-2 sm:mt-auto sm:flex-row sm:pt-5">
          <Link
            href={`/formations/${formation.slug}`}
            className="flex min-h-11 flex-1 items-center justify-center gap-1 rounded-xl border-2 border-[#1E3A5F] text-sm font-semibold text-[#1E3A5F] active:bg-[#1E3A5F]/10"
          >
            Détails
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/inscription"
            className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-[#F97316] text-sm font-semibold text-white active:bg-[#ea580c]"
          >
            S&apos;inscrire
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
