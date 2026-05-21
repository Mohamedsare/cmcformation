export type FormationCategory = string;

export interface Formation {
  slug: string;
  name: string;
  domain: string;
  domainFilter: string;
  category: FormationCategory;
  duration: string;
  cost: number;
  inscription: number;
  tranches: number[];
  description: string;
  image?: string;
  popular?: boolean;
  level?: string;
  certificate?: string;
  learnings: string[];
  careers: string[];
  conditions: string[];
}

const defaultConditions = [
  "Frais d'inscription : 25 000 FCFA",
  "Pièce d'identité valide",
  "Contact WhatsApp pour finaliser l'inscription",
];

export const formations: Formation[] = [
  {
    slug: "processus-traitement-minerai",
    name: "Processus de traitement de minerai",
    domain: "Mines",
    domainFilter: "Mines",
    category: "technique",
    duration: "06 à 12 mois",
    cost: 450000,
    inscription: 25000,
    tranches: [125000, 100000, 100000, 100000],
    description:
      "Formation professionnelle pour maîtriser les bases du traitement de minerai et les opérations liées à l'exploitation minière.",
    image: "/images/formation/processus-traitement-minerais.png",
    popular: true,
    learnings: [
      "Principes du traitement de minerai",
      "Opérations de concassage et broyage",
      "Séparation et enrichissement",
      "Sécurité en milieu minier",
      "Contrôle qualité des produits",
    ],
    careers: [
      "Opérateur de traitement",
      "Technicien de production minière",
      "Agent de contrôle qualité",
      "Assistant exploitation minière",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "mecanique-engins-lourds",
    name: "Mécanique d'engins lourds",
    domain: "Industrie / Maintenance",
    domainFilter: "Industrie",
    category: "technique",
    duration: "06 à 12 mois",
    cost: 650000,
    inscription: 25000,
    tranches: [225000, 200000, 100000, 100000],
    description:
      "Formation pratique en maintenance et réparation des engins lourds utilisés dans les mines et le BTP.",
    image: "/images/formation/mecanique-engins-lourds.png",
    popular: true,
    learnings: [
      "Diagnostic des pannes",
      "Maintenance préventive et corrective",
      "Systèmes hydrauliques et mécaniques",
      "Lubrification et entretien",
      "Sécurité atelier",
    ],
    careers: [
      "Mécanicien engins lourds",
      "Technicien maintenance chantier",
      "Agent maintenance mine",
      "Prestataire indépendant",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "electricite-usine",
    name: "Électricité d'usine",
    domain: "Électricité",
    domainFilter: "Électricité",
    category: "technique",
    duration: "06 à 12 mois",
    cost: 650000,
    inscription: 25000,
    tranches: [225000, 200000, 100000, 100000],
    description:
      "Formation en installations électriques industrielles et énergies renouvelables incluant le solaire.",
    image: "/images/formation/panneau-solaire.png",
    learnings: [
      "Installations électriques industrielles",
      "Lecture de schémas industriels",
      "Maintenance électrique d'usine",
      "Installation solaire photovoltaïque",
      "Sécurité électrique industrielle",
    ],
    careers: [
      "Électricien d'usine",
      "Technicien maintenance industrielle",
      "Installateur solaire",
      "Technicien énergie",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "electricite-batiment",
    name: "Électricité de bâtiment",
    domain: "Électricité",
    domainFilter: "Électricité",
    category: "technique",
    duration: "06 à 12 mois",
    cost: 500000,
    inscription: 25000,
    tranches: [125000, 125000, 125000, 100000],
    description:
      "Formation complète en électricité bâtiment pour installations résidentielles et tertiaires.",
    image: "/images/formation/electricite-batiment.png",
    popular: true,
    learnings: [
      "Bases de l'électricité bâtiment",
      "Lecture de schémas simples",
      "Installation et maintenance",
      "Sécurité électrique",
      "Câblage et tableaux",
    ],
    careers: [
      "Assistant électricien bâtiment",
      "Technicien installation",
      "Prestataire indépendant",
      "Agent maintenance bâtiment",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "electricite-automobile",
    name: "Électricité automobile",
    domain: "Électricité",
    domainFilter: "Électricité",
    category: "technique",
    duration: "06 à 12 mois",
    cost: 500000,
    inscription: 25000,
    tranches: [125000, 125000, 125000, 100000],
    description:
      "Formation en diagnostic et réparation des systèmes électriques des véhicules.",
    image: "/images/formation/electricite-automobile.png",
    learnings: [
      "Circuits électriques automobile",
      "Diagnostic électronique",
      "Batteries et alternateurs",
      "Éclairage et accessoires",
      "Sécurité atelier auto",
    ],
    careers: [
      "Électricien automobile",
      "Technicien diagnostic auto",
      "Agent garage",
      "Prestataire indépendant",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "forages",
    name: "Forages",
    domain: "Mines",
    domainFilter: "Mines",
    category: "technique",
    duration: "06 à 12 mois",
    cost: 450000,
    inscription: 25000,
    tranches: [125000, 100000, 100000, 100000],
    description:
      "Formation aux techniques de forage appliquées aux mines et aux chantiers.",
    image: "/images/formation/forage.png",
    learnings: [
      "Techniques de forage",
      "Équipements et outillage",
      "Sécurité chantier forage",
      "Contrôle et suivi des opérations",
      "Maintenance des équipements",
    ],
    careers: [
      "Opérateur forage",
      "Technicien forage",
      "Agent chantier minier",
      "Assistant exploitation",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "dynamitage",
    name: "Dynamitage",
    domain: "Mines",
    domainFilter: "Mines",
    category: "technique",
    duration: "06 à 12 mois",
    cost: 450000,
    inscription: 25000,
    tranches: [125000, 100000, 100000, 100000],
    description:
      "Formation aux principes et pratiques du dynamitage en milieu minier et carrière.",
    image: "/images/formation/dynamitage.png",
    learnings: [
      "Principes du dynamitage",
      "Préparation des chantiers",
      "Sécurité et réglementation",
      "Manipulation des explosifs",
      "Coordination des équipes",
    ],
    careers: [
      "Agent dynamitage",
      "Technicien mine",
      "Superviseur carrière",
      "Agent sécurité chantier",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "hse",
    name: "Hygiène Santé Sécurité au Travail-Environnement",
    domain: "HSE",
    domainFilter: "HSE",
    category: "technique",
    duration: "06 à 12 mois",
    cost: 650000,
    inscription: 25000,
    tranches: [225000, 200000, 100000, 100000],
    description:
      "Formation en hygiène, santé, sécurité au travail et protection de l'environnement.",
    image: "/images/formation/hsse.png",
    popular: true,
    learnings: [
      "Prévention des risques professionnels",
      "Hygiène et santé au travail",
      "Gestion environnementale",
      "Procédures HSE",
      "Audit et conformité",
    ],
    careers: [
      "Agent HSE",
      "Technicien sécurité",
      "Responsable environnement",
      "Consultant HSE",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "technicien-laboratoire-atl",
    name: "Technicien de Laboratoire ATL",
    domain: "Mines / Laboratoire",
    domainFilter: "Mines",
    category: "technique",
    duration: "06 à 12 mois",
    cost: 650000,
    inscription: 25000,
    tranches: [225000, 200000, 100000, 100000],
    description:
      "Formation en analyses de laboratoire appliquées aux secteurs miniers et industriels.",
    image: "/images/formation/technicien-laboratoire-ALT.png",
    learnings: [
      "Techniques d'analyse en laboratoire",
      "Prélèvements et échantillonnage",
      "Contrôle qualité",
      "Sécurité laboratoire",
      "Rapports et traçabilité",
    ],
    careers: [
      "Technicien laboratoire",
      "Agent contrôle qualité",
      "Assistant analyse minière",
      "Technicien industrie",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "conduite-engins-lourds",
    name: "Conduite Dumper, Chargeuse, Excavateur, Manitou, Bulldozer, Tractopelle",
    domain: "Conduite d'engins lourds",
    domainFilter: "Conduite d'engins",
    category: "conduite",
    duration: "04 mois",
    cost: 450000,
    inscription: 25000,
    tranches: [125000, 100000, 100000, 100000],
    description:
      "Formation pratique à la conduite des principaux engins lourds du BTP et des mines.",
    image: "/images/formation/conduite-engins-lourds.png",
    popular: true,
    learnings: [
      "Conduite dumper et chargeuse",
      "Conduite excavateur et manitou",
      "Conduite bulldozer et tractopelle",
      "Sécurité chantier",
      "Entretien de base des engins",
    ],
    careers: [
      "Conducteur d'engins lourds",
      "Opérateur mine",
      "Conducteur BTP",
      "Agent carrière",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "niveleuse",
    name: "Niveleuse",
    domain: "Conduite d'engins lourds",
    domainFilter: "Conduite d'engins",
    category: "conduite",
    duration: "04 mois",
    cost: 550000,
    inscription: 25000,
    tranches: [125000, 200000, 100000, 100000],
    description: "Formation spécialisée à la conduite de niveleuse sur chantier.",
    image: "/images/formation/niveleuse.png",
    learnings: [
      "Conduite niveleuse",
      "Nivellement et terrassement",
      "Sécurité chantier routier",
      "Maintenance préventive",
      "Coordination avec les équipes",
    ],
    careers: [
      "Conducteur niveleuse",
      "Opérateur terrassement",
      "Agent BTP",
      "Conducteur travaux publics",
    ],
    conditions: defaultConditions,
  },
  {
    slug: "grue",
    name: "Grue",
    domain: "Conduite d'engins lourds",
    domainFilter: "Conduite d'engins",
    category: "conduite",
    duration: "04 mois",
    cost: 650000,
    inscription: 25000,
    tranches: [225000, 200000, 100000, 100000],
    description: "Formation à la conduite et manipulation de grues sur chantier.",
    image: "/images/formation/conduite-engins-lourds.png",
    learnings: [
      "Conduite et manipulation de grue",
      "Levage et sécurité",
      "Signalisation chantier",
      "Maintenance de base",
      "Réglementation levage",
    ],
    careers: [
      "Conducteur de grue",
      "Opérateur levage",
      "Agent BTP",
      "Technicien chantier",
    ],
    conditions: defaultConditions,
  },
  ...commerceFormations(),
];

function commerceFormations(): Formation[] {
  const names = [
    "Secrétaire médicale",
    "Auxiliaire en pharmacie",
    "Délégué médical",
    "Caissière d'entreprise",
    "Secrétaire bureautique",
    "Secrétaire comptable",
    "Aide comptable",
    "Agent commercial",
    "Gestionnaire de stock / magasinier",
    "Tourisme et hôtellerie",
    "Décoration événementielle",
    "Transit et déclarant en douane",
    "Transport et logistique",
    "Maintenance informatique",
    "Système de sécurité / vidéo surveillance",
    "Infographie",
  ];

  return names.map((name) => {
    const slug = name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const filter =
      name.includes("informatique") || name.includes("Infographie")
        ? "Informatique"
        : name.includes("logistique") ||
            name.includes("Transit") ||
            name.includes("Transport")
          ? "Logistique"
          : "Commerce";

    return {
      slug,
      name,
      domain: "Commerce / Gestion / Services",
      domainFilter: filter,
      category: "commerce" as const,
      duration: "06 à 08 mois",
      cost: 250000,
      inscription: 25000,
      tranches: [75000, 75000, 75000],
      description: `Formation professionnelle en ${name.toLowerCase()} avec accompagnement pratique et certificat professionnel.`,
      level: "De la 6e au Bac et plus",
      certificate: "Certificat professionnel",
      learnings: [
        "Fondamentaux du métier",
        "Pratiques professionnelles",
        "Outils et procédures du secteur",
        "Communication professionnelle",
        "Préparation à l'insertion",
      ],
      careers: [
        `Agent ${name.split(" ")[0].toLowerCase()}`,
        "Assistant en entreprise",
        "Employé qualifié",
        "Entrepreneur indépendant",
      ],
      conditions: [
        ...defaultConditions,
        "Niveau requis : de la 6e au Bac et plus",
      ],
    };
  });
}

export function getFormationBySlug(slug: string): Formation | undefined {
  return formations.find((f) => f.slug === slug);
}

export function getSimilarFormations(formation: Formation, limit = 3): Formation[] {
  return formations
    .filter(
      (f) =>
        f.slug !== formation.slug &&
        (f.domainFilter === formation.domainFilter || f.category === formation.category)
    )
    .slice(0, limit);
}

export const popularFormations = formations.filter((f) => f.popular);
