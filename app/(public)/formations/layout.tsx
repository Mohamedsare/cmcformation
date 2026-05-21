import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formations | CMC Formation Koudougou",
  description:
    "Découvrez toutes les formations professionnelles disponibles à CMC Formation Koudougou.",
};

export default function FormationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
