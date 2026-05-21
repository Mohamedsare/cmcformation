import { siteConfig } from "@/data/site";

export type CertificateStatus =
  | "eligible"
  | "pending_review"
  | "issued"
  | "revoked";

export type CertificateMention =
  | "Passable"
  | "Bien"
  | "Très bien"
  | "Excellent";

export interface CertificateData {
  id: string;
  certificateNumber: string;
  verificationCode: string;
  apprenantId: string;
  apprenantName: string;
  formation: string;
  domain: string;
  level: string;
  mention: CertificateMention;
  status: CertificateStatus;
  sessionStart: string;
  sessionEnd: string;
  issueDate: string;
  duration: string;
  issuedBy: string;
  progressAtIssue: number;
  notes?: string;
}

export const CERTIFICATE_STATUS_LABELS: Record<CertificateStatus, string> = {
  eligible: "Éligible",
  pending_review: "En validation",
  issued: "Délivré",
  revoked: "Révoqué",
};

export const MENTION_OPTIONS: CertificateMention[] = [
  "Passable",
  "Bien",
  "Très bien",
  "Excellent",
];

export function generateCertificateNumber(): string {
  const year = new Date().getFullYear();
  const seq = String(Math.floor(10000 + Math.random() * 89999));
  return `CERT-${year}-${seq}`;
}

export function generateVerificationCode(): string {
  return `CMC-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase().slice(-4)}`;
}

export function formatCertDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export interface IssueCertificateInput {
  apprenantId: string;
  apprenantName: string;
  formation: string;
  domain: string;
  level: string;
  mention: CertificateMention;
  sessionStart: string;
  sessionEnd: string;
  duration: string;
  progressAtIssue: number;
  issuedBy?: string;
  notes?: string;
}

export function buildCertificate(input: IssueCertificateInput): CertificateData {
  return {
    id: `CERT-REC-${Date.now().toString(36).toUpperCase()}`,
    certificateNumber: generateCertificateNumber(),
    verificationCode: generateVerificationCode(),
    apprenantId: input.apprenantId,
    apprenantName: input.apprenantName,
    formation: input.formation,
    domain: input.domain,
    level: input.level,
    mention: input.mention,
    status: "issued",
    sessionStart: input.sessionStart,
    sessionEnd: input.sessionEnd,
    issueDate: new Date().toISOString().slice(0, 10),
    duration: input.duration,
    issuedBy: input.issuedBy ?? "Direction CMC Formation",
    progressAtIssue: input.progressAtIssue,
    notes: input.notes,
  };
}

export function getCertificateIssuer() {
  return {
    name: siteConfig.name,
    legalName: siteConfig.fullName,
    agrement: siteConfig.agrement,
    location: siteConfig.location,
    logo: siteConfig.logo,
  };
}
