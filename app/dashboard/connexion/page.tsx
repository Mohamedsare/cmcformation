import type { Metadata } from "next";
import { LoginScreen } from "@/components/dashboard/login-screen";

export const metadata: Metadata = {
  title: "Connexion | CMC Formation ERP",
  description: "Accès sécurisé au tableau de bord d'administration CMC Formation Koudougou",
  robots: { index: false, follow: false },
};

export default function ConnexionPage() {
  return <LoginScreen />;
}
