import { siteConfig } from "@/data/site";

export type PaymentMethod =
  | "especes"
  | "orange_money"
  | "moov_money"
  | "wave"
  | "virement"
  | "cheque";

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  especes: "Espèces",
  orange_money: "Orange Money",
  moov_money: "Moov Money",
  wave: "Wave",
  virement: "Virement bancaire",
  cheque: "Chèque",
};

export interface InvoiceLineItem {
  description: string;
  detail?: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface InvoiceData {
  invoiceNumber: string;
  paymentId: string;
  issueDate: string;
  paymentDate: string;
  paymentMethod: PaymentMethod;
  client: {
    id: string;
    name: string;
    phone: string;
    email?: string;
  };
  formation: string;
  tranche: string;
  trancheIndex: number;
  trancheTotal: number;
  items: InvoiceLineItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  amountInWords: string;
  notes?: string;
}

export function generateInvoiceNumber(): string {
  const year = new Date().getFullYear();
  const seq = String(Math.floor(10000 + Math.random() * 89999));
  return `FAC-${year}-${seq}`;
}

export function generatePaymentId(): string {
  return `PAY-${Date.now().toString(36).toUpperCase().slice(-8)}`;
}

function convertBelow1000(n: number): string {
  const units = [
    "",
    "un",
    "deux",
    "trois",
    "quatre",
    "cinq",
    "six",
    "sept",
    "huit",
    "neuf",
    "dix",
    "onze",
    "douze",
    "treize",
    "quatorze",
    "quinze",
    "seize",
    "dix-sept",
    "dix-huit",
    "dix-neuf",
  ];
  const tens = [
    "",
    "",
    "vingt",
    "trente",
    "quarante",
    "cinquante",
    "soixante",
    "soixante",
    "quatre-vingt",
    "quatre-vingt",
  ];

  if (n < 20) return units[n];
  if (n < 100) {
    const t = Math.floor(n / 10);
    const u = n % 10;
    if (t === 7 || t === 9) {
      const base = t === 7 ? "soixante" : "quatre-vingt";
      return u === 0 && t === 9 ? "quatre-vingts" : `${base}-${units[10 + u]}`;
    }
    if (t === 8 && u === 0) return "quatre-vingts";
    return u === 0 ? tens[t] : u === 1 && t !== 8 ? `${tens[t]} et un` : `${tens[t]}-${units[u]}`;
  }

  const h = Math.floor(n / 100);
  const r = n % 100;
  const head = h === 1 ? "cent" : `${units[h]} cent`;
  if (r === 0) return h > 1 ? `${head}s` : head;
  return `${head} ${convertBelow1000(r)}`;
}

export function amountToFrenchWords(amount: number): string {
  if (amount === 0) return "zéro franc CFA";

  const n = Math.round(amount);
  const parts: string[] = [];

  const billions = Math.floor(n / 1_000_000_000);
  const millions = Math.floor((n % 1_000_000_000) / 1_000_000);
  const thousands = Math.floor((n % 1_000_000) / 1000);
  const rest = n % 1000;

  if (billions) parts.push(`${convertBelow1000(billions)} milliard${billions > 1 ? "s" : ""}`);
  if (millions) parts.push(`${convertBelow1000(millions)} million${millions > 1 ? "s" : ""}`);
  if (thousands) parts.push(`${convertBelow1000(thousands)} mille`);
  if (rest) parts.push(convertBelow1000(rest));

  const words = parts.join(" ").replace(/\s+/g, " ").trim();
  return `${words} franc${n > 1 ? "s" : ""} CFA`;
}

export function parseTranche(tranche: string): { index: number; total: number } {
  const match = tranche.match(/(\d+)\s*\/\s*(\d+)/);
  if (match) return { index: Number(match[1]), total: Number(match[2]) };
  return { index: 1, total: 1 };
}

export interface RecordPaymentInput {
  apprenantId: string;
  apprenantName: string;
  phone: string;
  email?: string;
  formation: string;
  amount: number;
  tranche: string;
  paymentMethod: PaymentMethod;
  paymentDate: string;
  notes?: string;
}

export function buildInvoiceFromPayment(input: RecordPaymentInput): InvoiceData {
  const { index, total: trancheTotal } = parseTranche(input.tranche);
  const subtotal = input.amount;
  const taxRate = 0;
  const taxAmount = 0;
  const total = subtotal + taxAmount;

  const lineDescription =
    index === 1 && trancheTotal > 1
      ? `Frais d'inscription + tranche ${index}/${trancheTotal}`
      : `Tranche de formation ${index}/${trancheTotal}`;

  return {
    invoiceNumber: generateInvoiceNumber(),
    paymentId: generatePaymentId(),
    issueDate: input.paymentDate,
    paymentDate: input.paymentDate,
    paymentMethod: input.paymentMethod,
    client: {
      id: input.apprenantId,
      name: input.apprenantName,
      phone: input.phone,
      email: input.email,
    },
    formation: input.formation,
    tranche: input.tranche,
    trancheIndex: index,
    trancheTotal,
    items: [
      {
        description: lineDescription,
        detail: input.formation,
        quantity: 1,
        unitPrice: subtotal,
        total: subtotal,
      },
    ],
    subtotal,
    taxRate,
    taxAmount,
    total,
    amountInWords: amountToFrenchWords(total),
    notes: input.notes,
  };
}

export function formatInvoiceDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function rebuildInvoiceFromPayment(
  payment: {
    id: string;
    apprenant: string;
    formation: string;
    amount: number;
    tranche: string;
    date: string;
  },
  client: { id: string; phone: string; email?: string }
): InvoiceData {
  const built = buildInvoiceFromPayment({
    apprenantId: client.id,
    apprenantName: payment.apprenant,
    phone: client.phone,
    email: client.email,
    formation: payment.formation,
    amount: payment.amount,
    tranche: payment.tranche,
    paymentMethod: "especes",
    paymentDate: payment.date,
  });
  return {
    ...built,
    invoiceNumber: `FAC-2026-${payment.id.replace(/\D/g, "").slice(-5).padStart(5, "0")}`,
    paymentId: payment.id,
  };
}

export function getIssuerInfo() {
  return {
    name: siteConfig.name,
    legalName: siteConfig.fullName,
    agrement: siteConfig.agrement,
    address: siteConfig.address,
    city: siteConfig.location,
    phones: siteConfig.phones,
    email: siteConfig.email,
    logo: siteConfig.logo,
  };
}
