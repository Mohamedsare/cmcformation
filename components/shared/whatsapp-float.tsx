"use client";

import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter sur WhatsApp"
      className="fixed z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg active:scale-95 sm:right-6 sm:bottom-6 sm:hover:scale-105 sm:hover:bg-[#15803d]"
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "max(5.5rem, calc(env(safe-area-inset-bottom) + 4.5rem))",
      }}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
