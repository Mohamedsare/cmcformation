import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { navLinks, siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-[#111827] text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 sm:py-14 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white p-0.5">
              <Image
                src={siteConfig.logo}
                alt="CMC Formation"
                fill
                className="object-cover object-center"
                sizes="48px"
              />
            </span>
            <div>
              <p className="font-display font-bold text-white">CMC Formation</p>
              <p className="text-sm">Koudougou</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed">
            Centre de formations professionnelles basé à Koudougou, spécialisé
            dans les métiers des mines, du commerce, de l&apos;industrie, de
            l&apos;électricité, de la gestion et de la conduite d&apos;engins
            lourds.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Liens rapides</h3>
          <ul className="space-y-1">
            {navLinks.slice(0, 5).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center py-1 text-sm transition-colors active:text-[#F97316] sm:hover:text-[#F97316]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Domaines</h3>
          <ul className="space-y-2 text-sm">
            {["Mines", "BTP", "Industrie", "Commerce", "Électricité", "HSE"].map(
              (d) => (
                <li key={d}>{d}</li>
              )
            )}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
              <a
                href={`tel:${siteConfig.phones[0].replace(/\s/g, "")}`}
                className="break-all active:text-[#F97316]"
              >
                {siteConfig.phones.join(" / ")}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 active:text-[#F97316] sm:hover:text-[#F97316]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-11 items-center gap-2 break-all active:text-[#F97316] sm:hover:text-[#F97316]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#F97316]" />
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
              <span>{siteConfig.location}</span>
            </li>
          </ul>
        </div>
      </div>
      <div
        className="border-t border-gray-800 px-4 py-6 text-center text-xs text-gray-500 sm:px-6"
        style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
      >
        <p>© 2026 CMC Formation Koudougou. Tous droits réservés.</p>
        <p className="mt-1">
          Développé avec professionnalisme pour la formation professionnelle au
          Burkina Faso.
        </p>
      </div>
    </footer>
  );
}
