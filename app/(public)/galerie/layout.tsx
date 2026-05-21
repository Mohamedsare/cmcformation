import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galerie | CMC Formation Koudougou",
  description: "Photos et aperçu des formations et du centre CMC Formation.",
};

export default function GalerieLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
