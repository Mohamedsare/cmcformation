export type InscriptionStatus = "nouveau" | "en_cours" | "valide" | "refuse";
export type PaymentStatus = "paye" | "partiel" | "en_attente" | "retard";

export interface AdminInscription {
  id: string;
  name: string;
  phone: string;
  email?: string;
  city: string;
  formation: string;
  level: string;
  status: InscriptionStatus;
  date: string;
  message?: string;
}

export interface AdminApprenant {
  id: string;
  name: string;
  phone: string;
  email?: string;
  city?: string;
  level?: string;
  formation: string;
  domain?: string;
  progress: number;
  paymentStatus: PaymentStatus;
  nextTranche?: string;
  sessionStart?: string;
  sessionEnd?: string;
}

export type CertificateStatus =
  | "eligible"
  | "pending_review"
  | "issued"
  | "revoked";

export type CertificateMention = "Passable" | "Bien" | "Très bien" | "Excellent";

export interface AdminCertificate {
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
  issueDate?: string;
  duration: string;
  issuedBy?: string;
  progressAtIssue: number;
  notes?: string;
}

export interface AdminPayment {
  id: string;
  apprenant: string;
  formation: string;
  amount: number;
  tranche: string;
  status: PaymentStatus;
  date: string;
}

export interface AdminMessage {
  id: string;
  name: string;
  email?: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  read: boolean;
  archived?: boolean;
}

export const dashboardStats = {
  inscriptionsMonth: 47,
  inscriptionsTrend: 12,
  apprenantsActifs: 186,
  apprenantsTrend: 8,
  revenusMois: 12450000,
  revenusTrend: 15,
  tauxConversion: 68,
  conversionTrend: 3,
  formationsActives: 28,
  demandesEnAttente: 14,
  paiementsRetard: 9,
  messagesNonLus: 6,
  tauxRemplissage: 78,
  remplissageTrend: 5,
  delaiMoyenReponse: 1.4,
  delaiTrend: -18,
  satisfaction: 4.6,
  satisfactionTrend: 2,
  impayesTotal: 3420000,
  impayesTrend: -4,
  prospectsChauds: 23,
  prospectsTrend: 9,
};

export const periodComparison = {
  label: "Mai 2026",
  vsLabel: "Avril 2026",
  inscriptions: { current: 47, previous: 42, delta: 12 },
  revenus: { current: 12450000, previous: 11200000, delta: 11 },
  conversion: { current: 68, previous: 65, delta: 5 },
};

export const businessHealth = {
  score: 82,
  label: "Bonne santé",
  factors: [
    { name: "Conversion inscriptions", score: 85, status: "good" as const },
    { name: "Encaissements", score: 78, status: "good" as const },
    { name: "Remplissage sessions", score: 72, status: "warning" as const },
    { name: "Délais de réponse", score: 91, status: "good" as const },
    { name: "Impayés", score: 64, status: "warning" as const },
  ],
};

export const strategicObjectives = [
  {
    id: "obj-1",
    title: "Inscriptions Q2",
    current: 47,
    target: 60,
    unit: "inscriptions",
    deadline: "30 juin 2026",
    priority: "high" as const,
  },
  {
    id: "obj-2",
    title: "Revenus mai",
    current: 12450000,
    target: 15000000,
    unit: "FCFA",
    deadline: "31 mai 2026",
    priority: "high" as const,
  },
  {
    id: "obj-3",
    title: "Taux conversion",
    current: 68,
    target: 75,
    unit: "%",
    deadline: "30 juin 2026",
    priority: "medium" as const,
  },
  {
    id: "obj-4",
    title: "Sessions à 80% capacité",
    current: 14,
    target: 20,
    unit: "sessions",
    deadline: "30 juin 2026",
    priority: "medium" as const,
  },
];

export const decisionInsights = [
  {
    id: "ins-1",
    type: "urgent" as const,
    title: "14 demandes non traitées depuis +48h",
    description:
      "Risque de perte de prospects. Prioriser Commerce et Engins lourds (forte demande).",
    action: "Traiter les inscriptions",
    href: "/dashboard/inscriptions?filter=nouveau",
    metric: "14 en attente",
  },
  {
    id: "ins-2",
    type: "revenue" as const,
    title: "3,4 M FCFA d'impayés cumulés",
    description:
      "9 apprenants en retard. Relance groupée recommandée avant fin de mois.",
    action: "Voir les relances",
    href: "/dashboard/paiements?filter=retard",
    metric: "9 retards",
  },
  {
    id: "ins-3",
    type: "growth" as const,
    title: "Commerce : +22% vs mois dernier",
    description:
      "Filière la plus demandée. Envisager une session supplémentaire en juin.",
    action: "Planifier session",
    href: "/dashboard/formations",
    metric: "+22%",
  },
  {
    id: "ins-4",
    type: "opportunity" as const,
    title: "Demande entreprise BTP Sahel (8 places HSE)",
    description:
      "Contrat groupe potentiel ~1,8 M FCFA. Réponse sous 24h recommandée.",
    action: "Répondre au message",
    href: "/dashboard/messages",
    metric: "8 places",
  },
];

export const conversionFunnel = [
  { stage: "Visites site", count: 1240, rate: 100 },
  { stage: "Demandes reçues", count: 312, rate: 25 },
  { stage: "Contact établi", count: 198, rate: 63 },
  { stage: "Inscriptions validées", count: 89, rate: 45 },
  { stage: "Paiement 1ère tranche", count: 72, rate: 81 },
];

export const paymentAging = [
  { bucket: "0-7 jours", amount: 890000, count: 12, severity: "ok" as const },
  { bucket: "8-15 jours", amount: 1240000, count: 8, severity: "warning" as const },
  { bucket: "16-30 jours", amount: 980000, count: 5, severity: "warning" as const },
  { bucket: "+30 jours", amount: 1200000, count: 4, severity: "critical" as const },
];

export const formationPerformance = [
  {
    name: "Secrétaire comptable",
    domain: "Commerce",
    inscriptions: 18,
    capacity: 25,
    revenue: 2250000,
    trend: 22,
    fillRate: 72,
  },
  {
    name: "Conduite engins lourds",
    domain: "Engins lourds",
    inscriptions: 15,
    capacity: 20,
    revenue: 3750000,
    trend: 15,
    fillRate: 75,
  },
  {
    name: "Électricité bâtiment",
    domain: "Électricité",
    inscriptions: 12,
    capacity: 20,
    revenue: 1800000,
    trend: 8,
    fillRate: 60,
  },
  {
    name: "HSE",
    domain: "HSE",
    inscriptions: 9,
    capacity: 15,
    revenue: 1350000,
    trend: -3,
    fillRate: 60,
  },
  {
    name: "Processus traitement minerai",
    domain: "Mines",
    inscriptions: 7,
    capacity: 12,
    revenue: 2100000,
    trend: 12,
    fillRate: 58,
  },
];

export const inscriptionsByCity = [
  { city: "Koudougou", count: 28, share: 36 },
  { city: "Ouagadougou", count: 22, share: 28 },
  { city: "Bobo-Dioulasso", count: 14, share: 18 },
  { city: "Dedougou", count: 8, share: 10 },
  { city: "Autres", count: 6, share: 8 },
];

export const weeklyInscriptions = [
  { day: "Lun", count: 8 },
  { day: "Mar", count: 12 },
  { day: "Mer", count: 6 },
  { day: "Jeu", count: 15 },
  { day: "Ven", count: 9 },
  { day: "Sam", count: 4 },
  { day: "Dim", count: 2 },
];

export const pipelineSummary = [
  { status: "nouveau", label: "Nouveau", count: 8, color: "#3b82f6" },
  { status: "en_cours", label: "En cours", count: 6, color: "#f59e0b" },
  { status: "valide", label: "Validé", count: 4, color: "#16a34a" },
  { status: "refuse", label: "Refusé", count: 1, color: "#ef4444" },
];

export const upcomingDeadlines = [
  {
    id: "dl-1",
    date: "2026-05-22",
    label: "Clôture relances impayés",
    type: "payment" as const,
    urgent: true,
  },
  {
    id: "dl-2",
    date: "2026-05-25",
    label: "Session Engins lourds — début",
    type: "session" as const,
    urgent: false,
  },
  {
    id: "dl-3",
    date: "2026-05-28",
    label: "Échéance tranches (12 apprenants)",
    type: "payment" as const,
    urgent: true,
  },
  {
    id: "dl-4",
    date: "2026-06-01",
    label: "Rapport mensuel direction",
    type: "admin" as const,
    urgent: false,
  },
  {
    id: "dl-5",
    date: "2026-06-05",
    label: "Ouverture inscriptions session été",
    type: "inscription" as const,
    urgent: false,
  },
];

export const kpiSparklines = {
  inscriptions: [32, 38, 35, 42, 40, 45, 47],
  revenus: [8.2, 9.1, 10.5, 11.2, 11.8, 12.1, 12.45],
  conversion: [62, 64, 63, 65, 66, 67, 68],
  apprenants: [168, 172, 175, 178, 180, 184, 186],
};

export const revenueForecast = {
  projected: 14200000,
  confidence: 87,
  gapToTarget: 800000,
};

export const inscriptions: AdminInscription[] = [
  {
    id: "INS-1042",
    name: "Ouedraogo Ibrahim",
    phone: "+226 70 12 34 56",
    email: "ibrahim.o@email.com",
    city: "Koudougou",
    formation: "Électricité de bâtiment",
    level: "BEPC",
    status: "nouveau",
    date: "2026-05-21",
    message: "Disponible dès septembre",
  },
  {
    id: "INS-1041",
    name: "Sawadogo Aminata",
    phone: "+226 75 98 76 54",
    city: "Ouagadougou",
    formation: "Conduite engins lourds",
    level: "BAC",
    status: "en_cours",
    date: "2026-05-20",
  },
  {
    id: "INS-1040",
    name: "Kabore Jean",
    phone: "+226 78 11 22 33",
    city: "Bobo-Dioulasso",
    formation: "HSE",
    level: "Licence",
    status: "valide",
    date: "2026-05-19",
  },
  {
    id: "INS-1039",
    name: "Traore Fatimata",
    phone: "+226 70 55 44 33",
    city: "Koudougou",
    formation: "Secrétaire comptable",
    level: "BAC",
    status: "nouveau",
    date: "2026-05-18",
  },
  {
    id: "INS-1038",
    name: "Zongo Paul",
    phone: "+226 76 33 22 11",
    city: "Dedougou",
    formation: "Mécanique engins lourds",
    level: "BEPC",
    status: "en_cours",
    date: "2026-05-17",
  },
  {
    id: "INS-1037",
    name: "Compaore Mariam",
    phone: "+226 71 88 99 00",
    city: "Koudougou",
    formation: "Processus traitement minerai",
    level: "BAC+2",
    status: "valide",
    date: "2026-05-16",
  },
];

export const apprenants: AdminApprenant[] = [
  {
    id: "APP-301",
    name: "Ouedraogo Ibrahim",
    phone: "+226 70 12 34 56",
    formation: "Électricité bâtiment",
    progress: 45,
    paymentStatus: "partiel",
    nextTranche: "15 juin 2026",
  },
  {
    id: "APP-302",
    name: "Sawadogo Aminata",
    phone: "+226 75 98 76 54",
    formation: "Conduite engins lourds",
    progress: 72,
    paymentStatus: "paye",
  },
  {
    id: "APP-303",
    name: "Kabore Jean",
    phone: "+226 78 11 22 33",
    formation: "HSE",
    progress: 28,
    paymentStatus: "en_attente",
    nextTranche: "01 juin 2026",
  },
  {
    id: "APP-304",
    name: "Traore Fatimata",
    phone: "+226 70 55 44 33",
    formation: "Secrétaire comptable",
    progress: 60,
    paymentStatus: "retard",
    nextTranche: "En retard",
  },
  {
    id: "APP-305",
    name: "Compaore Mariam",
    phone: "+226 71 88 99 00",
    email: "mariam.compaore@email.com",
    city: "Koudougou",
    level: "BAC+2",
    formation: "Processus traitement minerai",
    domain: "Mines",
    progress: 100,
    paymentStatus: "paye",
    sessionStart: "2025-09-01",
    sessionEnd: "2026-04-30",
  },
  {
    id: "APP-306",
    name: "Kabore Jean",
    phone: "+226 78 11 22 33",
    city: "Bobo-Dioulasso",
    level: "Licence",
    formation: "HSE",
    domain: "HSE",
    progress: 100,
    paymentStatus: "paye",
    sessionStart: "2025-10-01",
    sessionEnd: "2026-05-15",
  },
  {
    id: "APP-307",
    name: "Zongo Paul",
    phone: "+226 76 33 22 11",
    city: "Dedougou",
    level: "BEPC",
    formation: "Mécanique engins lourds",
    domain: "Engins lourds",
    progress: 95,
    paymentStatus: "partiel",
    sessionStart: "2025-11-01",
    sessionEnd: "2026-06-30",
  },
];

export const certificates: AdminCertificate[] = [
  {
    id: "CERT-REC-001",
    certificateNumber: "CERT-2026-10482",
    verificationCode: "CMC-A7K2M9-X4F2",
    apprenantId: "APP-305",
    apprenantName: "Compaore Mariam",
    formation: "Processus traitement minerai",
    domain: "Mines",
    level: "BAC+2",
    mention: "Très bien",
    status: "issued",
    sessionStart: "2025-09-01",
    sessionEnd: "2026-04-30",
    issueDate: "2026-05-10",
    duration: "8 mois",
    issuedBy: "Direction CMC Formation",
    progressAtIssue: 100,
  },
  {
    id: "CERT-REC-002",
    certificateNumber: "CERT-2026-10391",
    verificationCode: "CMC-B3N8P1-K7J5",
    apprenantId: "APP-306",
    apprenantName: "Kabore Jean",
    formation: "HSE",
    domain: "HSE",
    level: "Licence",
    mention: "Bien",
    status: "issued",
    sessionStart: "2025-10-01",
    sessionEnd: "2026-05-15",
    issueDate: "2026-05-18",
    duration: "7 mois",
    issuedBy: "Direction CMC Formation",
    progressAtIssue: 100,
  },
  {
    id: "CERT-REC-003",
    certificateNumber: "CERT-2026-09876",
    verificationCode: "CMC-C9R4T6-M2H8",
    apprenantId: "APP-307",
    apprenantName: "Zongo Paul",
    formation: "Mécanique engins lourds",
    domain: "Engins lourds",
    level: "BEPC",
    mention: "Bien",
    status: "eligible",
    sessionStart: "2025-11-01",
    sessionEnd: "2026-06-30",
    duration: "8 mois",
    progressAtIssue: 95,
  },
];

export const payments: AdminPayment[] = [
  {
    id: "PAY-801",
    apprenant: "Ouedraogo Ibrahim",
    formation: "Électricité bâtiment",
    amount: 125000,
    tranche: "Tranche 2/4",
    status: "paye",
    date: "2026-05-15",
  },
  {
    id: "PAY-802",
    apprenant: "Traore Fatimata",
    formation: "Secrétaire comptable",
    amount: 75000,
    tranche: "Tranche 2/3",
    status: "retard",
    date: "2026-05-01",
  },
  {
    id: "PAY-803",
    apprenant: "Kabore Jean",
    formation: "HSE",
    amount: 225000,
    tranche: "Tranche 1/4",
    status: "en_attente",
    date: "2026-05-20",
  },
];

export const messages: AdminMessage[] = [
  {
    id: "MSG-12",
    name: "Parent — Sawadogo",
    email: "sawadogo.parent@email.com",
    subject: "Renseignement inscription",
    preview: "Bonjour, je souhaite inscrire mon fils en conduite d'engins...",
    body: "Bonjour,\n\nJe souhaite inscrire mon fils, âgé de 22 ans (BAC), à la formation conduite d'engins lourds. Nous sommes basés à Ouagadougou. Pouvez-vous nous indiquer les prochaines dates de rentrée et le montant total ?\n\nMerci.",
    date: "2026-05-21",
    read: false,
  },
  {
    id: "MSG-11",
    name: "Entreprise BTP Sahel",
    email: "contact@btp-sahel.bf",
    subject: "Formation groupe",
    preview: "Nous cherchons une formation HSE pour 8 employés...",
    body: "Madame, Monsieur,\n\nNotre entreprise BTP Sahel souhaite organiser une formation HSE pour 8 employés sur site ou à Koudougou. Merci de nous transmettre un devis groupé et les disponibilités en juin.\n\nCordialement.",
    date: "2026-05-20",
    read: false,
  },
  {
    id: "MSG-10",
    name: "Zongo Paul",
    email: "zongo.paul@email.com",
    subject: "Report de tranche",
    preview: "Puis-je reporter ma tranche de paiement au mois prochain ?",
    body: "Bonjour,\n\nSuite à des difficultés passagères, je souhaiterais reporter ma tranche 2/3 au mois prochain. Merci de me confirmer si c'est possible.\n\nZongo Paul — Secrétaire comptable.",
    date: "2026-05-19",
    read: true,
  },
];

export const revenueByMonth = [
  { month: "Jan", amount: 8200000 },
  { month: "Fév", amount: 9100000 },
  { month: "Mar", amount: 10500000 },
  { month: "Avr", amount: 11200000 },
  { month: "Mai", amount: 12450000 },
];

export const inscriptionsByDomain = [
  { domain: "Mines", count: 42 },
  { domain: "Électricité", count: 38 },
  { domain: "Engins lourds", count: 35 },
  { domain: "Commerce", count: 52 },
  { domain: "HSE", count: 19 },
];

export const recentActivity = [
  { id: 1, text: "Nouvelle demande — Électricité bâtiment", time: "Il y a 12 min", type: "inscription" },
  { id: 2, text: "Paiement reçu — 125 000 FCFA (Ouedraogo I.)", time: "Il y a 1h", type: "payment" },
  { id: 3, text: "Apprenant validé — HSE (Kabore Jean)", time: "Il y a 3h", type: "success" },
  { id: 4, text: "Message non lu — Formation groupe", time: "Il y a 5h", type: "message" },
  { id: 5, text: "Relance envoyée — 3 impayés", time: "Il y a 6h", type: "payment" },
  { id: 6, text: "Session Commerce — 72% remplie", time: "Hier", type: "success" },
];
