export const siteConfig = {
  name: "CMC Formation Koudougou",
  fullName: "Centre des Métiers des Mines et du Commerce",
  agrement: "2022-052/MSJE/SG",
  location: "Koudougou, Burkina Faso",
  address:
    "Quartier Burkina, 1er étage de l'immeuble en face de l'Alimentation Le Bon Samaritain, à proximité du marché de Burkina.",
  phones: ["+226 70 75 39 44", "+226 75 75 39 44"],
  fixe: ["02 17 62 62", "78 27 78 40"],
  email: "cmcformation2022@gmail.com",
  inscriptionFee: 25000,
  nextIntake: "Prochaine rentrée : contactez-nous pour les dates",
  openingHours: "Lun – Sam : 8h – 18h",
  logo: "/images/domaine-formation/logo.png",
  heroImage: "/images/domaine-formation/apprenant.png",
  buildingImage: "/images/domaine-formation/batiment-cmc-formation.png",
  whyImage: "/images/domaine-formation/pourquoi.png",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Koudougou+Quartier+Burkina+Burkina+Faso&hl=fr&z=15&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Koudougou+Quartier+Burkina+Burkina+Faso",
};

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/formations", label: "Formations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/inscription", label: "Frais & Inscription" },
  { href: "/galerie", label: "Galerie" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const defaultMetadata = {
  title: "CMC Formation Koudougou | Formations professionnelles au Burkina Faso",
  description:
    "Centre de formations professionnelles à Koudougou dans les métiers des mines, du BTP, de l'industrie, du commerce, de l'électricité, de la gestion et de la conduite d'engins lourds.",
  keywords: [
    "formation professionnelle Burkina Faso",
    "formation Koudougou",
    "CMC Formation",
    "formation mines Burkina Faso",
    "formation conduite engins lourds",
    "formation BTP Burkina",
    "formation commerce Koudougou",
    "formation électricité bâtiment",
    "formation HSE Burkina Faso",
  ],
};

export const timeline = [
  { year: "2022", title: "Création du centre", desc: "Lancement de CMC Formation Koudougou avec agrément officiel." },
  { year: "2023", title: "Extension des filières", desc: "Ajout des formations mines, engins lourds et HSE." },
  { year: "2024", title: "Renforcement technique", desc: "Développement électricité, mécanique et laboratoire ATL." },
  { year: "2026", title: "Référence régionale", desc: "Plus de 20 filières professionnelles à Koudougou." },
];
