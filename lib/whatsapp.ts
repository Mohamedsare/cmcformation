export const WHATSAPP_NUMBER = "22670753944";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function whatsappLink(message?: string): string {
  if (!message) return WHATSAPP_URL;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  const normalized = digits.startsWith("226")
    ? digits
    : `226${digits.replace(/^0+/, "")}`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function inscriptionMessage(formation?: string): string {
  const base =
    "Bonjour CMC Formation, je souhaite avoir des informations pour m'inscrire";
  return formation ? `${base} à la formation ${formation}.` : `${base}.`;
}
