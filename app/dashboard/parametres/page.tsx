"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Bell, Shield, Users, ArrowRight } from "lucide-react";
import { useAuth } from "@/components/dashboard/auth-provider";
import { DashboardShell } from "@/components/dashboard/shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/data/site";
import { useToast } from "@/components/dashboard/toast";
import { cn } from "@/lib/utils";

const sections = [
  { id: "centre", label: "Centre", icon: Building2 },
  { id: "equipe", label: "Équipe", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "securite", label: "Sécurité", icon: Shield },
] as const;

type SectionId = (typeof sections)[number]["id"];

const defaults = {
  name: siteConfig.name,
  agrement: siteConfig.agrement,
  address: siteConfig.address,
  phone: siteConfig.phones[0],
  email: siteConfig.email,
  fee: "25000",
  emailNotif: true,
  smsNotif: false,
  twoFactor: false,
};

export default function ParametresPage() {
  const { toast } = useToast();
  const { isAdmin } = useAuth();
  const [active, setActive] = useState<SectionId>("centre");
  const [form, setForm] = useState(defaults);
  const [saved, setSaved] = useState(defaults);

  function handleSave() {
    setSaved({ ...form });
    toast({
      title: "Paramètres enregistrés",
      description: "Modifications sauvegardées (démo locale).",
    });
  }

  function handleCancel() {
    setForm({ ...saved });
    toast({ type: "info", title: "Modifications annulées" });
  }

  return (
    <DashboardShell title="Paramètres" subtitle="Configuration de la plateforme ERP">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-gray-200/80 bg-white p-2 lg:flex-col lg:overflow-visible">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(s.id)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium lg:w-full",
                active === s.id
                  ? "bg-[#1E3A5F] text-white"
                  : "text-[#6B7280] hover:bg-[#F9FAFB]"
              )}
            >
              <s.icon className="h-4 w-4" />
              {s.label}
            </button>
          ))}
        </nav>

        <div className="space-y-6 rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm">
          {active === "centre" && (
            <div>
              <h2 className="font-display text-lg font-bold">Informations du centre</h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Données affichées sur le site public
              </p>
              <Separator className="my-6" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Nom</label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Agrément</label>
                  <Input
                    value={form.agrement}
                    onChange={(e) => setForm({ ...form, agrement: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium">Adresse</label>
                  <Input
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Téléphone</label>
                  <Input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Email</label>
                  <Input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="h-11"
                  />
                </div>
              </div>
              <Separator className="my-6" />
              <div>
                <h2 className="font-display text-lg font-bold">Frais d&apos;inscription</h2>
                <div className="mt-4 max-w-xs">
                  <label className="mb-1.5 block text-sm font-medium">Montant (FCFA)</label>
                  <Input
                    type="number"
                    value={form.fee}
                    onChange={(e) => setForm({ ...form, fee: e.target.value })}
                    className="h-11"
                  />
                </div>
              </div>
            </div>
          )}

          {active === "equipe" && (
            <div>
              <h2 className="font-display text-lg font-bold">Équipe & rôles</h2>
              <p className="mt-4 text-sm text-[#6B7280]">
                Déléguez à la secrétaire ou à la gérante les tâches du tableau de bord
                (inscriptions, messages, paiements, certificats, etc.).
              </p>
              {isAdmin ? (
                <Button variant="accent" className="mt-6 gap-2" asChild>
                  <Link href="/dashboard/roles">
                    Ouvrir rôles & permissions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              ) : (
                <p className="mt-4 text-sm text-amber-800">
                  Seul l&apos;administrateur peut modifier les accès de l&apos;équipe.
                </p>
              )}
            </div>
          )}

          {active === "notifications" && (
            <div>
              <h2 className="font-display text-lg font-bold">Notifications</h2>
              <div className="mt-4 space-y-3">
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-3">
                  <input
                    type="checkbox"
                    checked={form.emailNotif}
                    onChange={(e) =>
                      setForm({ ...form, emailNotif: e.target.checked })
                    }
                    className="h-4 w-4"
                  />
                  <span className="text-sm font-medium">Alertes par email</span>
                </label>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-3">
                  <input
                    type="checkbox"
                    checked={form.smsNotif}
                    onChange={(e) =>
                      setForm({ ...form, smsNotif: e.target.checked })
                    }
                    className="h-4 w-4"
                  />
                  <span className="text-sm font-medium">Alertes SMS (à venir)</span>
                </label>
              </div>
            </div>
          )}

          {active === "securite" && (
            <div>
              <h2 className="font-display text-lg font-bold">Sécurité</h2>
              <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border p-3">
                <input
                  type="checkbox"
                  checked={form.twoFactor}
                  onChange={(e) =>
                    setForm({ ...form, twoFactor: e.target.checked })
                  }
                  className="h-4 w-4"
                />
                <span className="text-sm font-medium">
                  Authentification à deux facteurs (2FA)
                </span>
              </label>
            </div>
          )}

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-6">
            <Button variant="outline" onClick={handleCancel}>
              Annuler
            </Button>
            <Button variant="accent" onClick={handleSave}>
              Enregistrer
            </Button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
