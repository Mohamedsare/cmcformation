"use client";

import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { formatFCFA } from "@/lib/utils";
import { whatsappLink, inscriptionMessage } from "@/lib/whatsapp";

interface FormationMobileCtaProps {
  formationName: string;
  cost: number;
}

export function FormationMobileCta({ formationName, cost }: FormationMobileCtaProps) {
  const waMsg = inscriptionMessage(formationName);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 p-3 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] backdrop-blur-lg lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-[#6B7280]">À partir de</p>
          <p className="font-display text-lg font-bold text-[#F97316]">
            {formatFCFA(cost)}
          </p>
        </div>
        <Button variant="whatsapp" size="sm" className="shrink-0 px-3" asChild>
          <a href={whatsappLink(waMsg)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-4 w-4" />
          </a>
        </Button>
        <Button variant="accent" size="sm" className="shrink-0" asChild>
          <Link href="/inscription">S&apos;inscrire</Link>
        </Button>
      </div>
    </div>
  );
}
