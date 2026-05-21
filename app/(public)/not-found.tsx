import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-6xl font-bold text-[#1E3A5F]">404</p>
      <h1 className="mt-4 text-2xl font-bold text-[#111827]">
        Page introuvable
      </h1>
      <p className="mt-2 max-w-md text-[#6B7280]">
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Button className="mt-8" asChild>
        <Link href="/">Retour à l&apos;accueil</Link>
      </Button>
    </section>
  );
}
