"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogIn,
  Mail,
  Shield,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AgrementBadge } from "@/components/shared/agrement-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/components/dashboard/auth-provider";
import { siteConfig } from "@/data/site";
import { ADMIN_USER, DEFAULT_STAFF_MEMBERS } from "@/lib/auth/defaults";
import type { LoginErrorCode } from "@/lib/auth/session";
import { getRememberedEmail } from "@/lib/auth/session";
import { cn } from "@/lib/utils";

const ERROR_MESSAGES: Record<LoginErrorCode, string> = {
  empty_fields: "Veuillez renseigner votre courriel et votre mot de passe.",
  invalid_credentials: "Courriel ou mot de passe incorrect. Vérifiez vos identifiants.",
  account_disabled:
    "Ce compte a été désactivé. Contactez l'administrateur du centre.",
};

const ERP_FEATURES = [
  { icon: Users, text: "Inscriptions & dossiers apprenants" },
  { icon: Shield, text: "Certificats, paiements et suivi" },
  { icon: ShieldCheck, text: "Accès par rôle (secrétaire, gérante, admin)" },
] as const;

const demoAccounts = [
  {
    label: "Direction — Administrateur",
    name: ADMIN_USER.name,
    email: ADMIN_USER.email,
    password: ADMIN_USER.password,
    hint: "Accès complet, rôles, site public",
  },
  ...DEFAULT_STAFF_MEMBERS.map((m) => ({
    label: m.jobTitle,
    name: m.name,
    email: m.email,
    password: m.password,
    hint: `${m.permissions.length} permissions actives`,
  })),
];

export function LoginScreen() {
  const router = useRouter();
  const { login, user, ready } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<LoginErrorCode | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (ready && user) {
      router.replace("/dashboard");
    }
  }, [ready, user, router]);

  useEffect(() => {
    const saved = getRememberedEmail();
    if (saved) {
      setEmail(saved);
      setRemember(true);
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    await new Promise((r) => setTimeout(r, 400));

    const result = login(email, password, remember);
    setSubmitting(false);

    if (result.ok) {
      router.replace("/dashboard");
      return;
    }

    setError(result.error);
    setShake(true);
    window.setTimeout(() => setShake(false), 500);
  }

  function fillDemo(acc: (typeof demoAccounts)[number]) {
    setEmail(acc.email);
    setPassword(acc.password);
    setError(null);
  }

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0f1729]">
        <Loader2 className="h-8 w-8 animate-spin text-white/60" />
      </div>
    );
  }

  if (user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0f1729] text-sm text-white/70">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Redirection vers le tableau de bord…
      </div>
    );
  }

  return (
    <div className="flex min-h-screen min-h-[100dvh]">
      {/* Panneau marque (desktop) */}
      <aside className="relative hidden w-[min(48%,560px)] shrink-0 lg:flex lg:flex-col">
        <Image
          src={siteConfig.buildingImage}
          alt="Bâtiment CMC Formation Koudougou"
          fill
          priority
          className="object-cover"
          sizes="560px"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f1729]/95 via-[#1E3A5F]/88 to-[#1E3A5F]/75" />
        <div className="relative flex flex-1 flex-col justify-between p-10 xl:p-12">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-2xl bg-white/10 p-2 pr-4 backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              <span className="relative block h-12 w-12 overflow-hidden rounded-xl bg-white shadow-lg">
                <Image
                  src={siteConfig.logo}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-white">CMC Formation</p>
                <p className="text-xs text-white/70">Koudougou</p>
              </div>
            </Link>
          </div>

          <div className="max-w-md">
            <AgrementBadge variant="dark" className="mb-6" />
            <h2 className="font-display text-3xl font-bold leading-tight text-white xl:text-4xl">
              Espace administration du centre
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Connectez-vous pour gérer les inscriptions, les apprenants, les
              paiements et le suivi pédagogique — réservé au personnel autorisé.
            </p>
            <ul className="mt-8 space-y-4">
              {ERP_FEATURES.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-white/90">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Icon className="h-5 w-5 text-[#F97316]" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} {siteConfig.name} — Usage interne
          </p>
        </div>
      </aside>

      {/* Formulaire */}
      <main className="flex flex-1 flex-col bg-[#F9FAFB]">
        <div className="border-b border-gray-200/80 bg-white px-4 py-4 lg:hidden">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="relative block h-10 w-10 overflow-hidden rounded-lg">
              <Image
                src={siteConfig.logo}
                alt=""
                fill
                className="object-cover"
                sizes="40px"
              />
            </span>
            <span className="font-display text-sm font-bold text-[#1E3A5F]">
              CMC Formation
            </span>
          </Link>
        </div>

        <div className="flex flex-1 flex-col justify-center px-4 py-10 sm:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto w-full max-w-[420px]">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                Tableau de bord ERP
              </p>
              <h1 className="mt-2 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
                Connexion
              </h1>
              <p className="mt-2 text-sm text-[#6B7280]">
                Identifiants fournis par la direction du centre.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className={cn(
                "rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm sm:p-8",
                shake && "animate-login-shake"
              )}
              noValidate
            >
              {error && (
                <div
                  role="alert"
                  className="mb-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <p className="font-medium leading-snug">{ERROR_MESSAGES[error]}</p>
                </div>
              )}

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Adresse courriel</Label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
                      aria-hidden
                    />
                    <Input
                      id="login-email"
                      type="email"
                      name="email"
                      autoComplete="username"
                      autoFocus
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      aria-invalid={error === "invalid_credentials" || error === "empty_fields"}
                      className="h-12 pl-11"
                      placeholder="nom@cmcformation.bf"
                      disabled={submitting}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Label htmlFor="login-password">Mot de passe</Label>
                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Réinitialisation accès tableau de bord")}`}
                      className="text-xs font-medium text-[#1E3A5F] hover:underline"
                    >
                      Mot de passe oublié ?
                    </a>
                  </div>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
                      aria-hidden
                    />
                    <Input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError(null);
                      }}
                      aria-invalid={error === "invalid_credentials" || error === "empty_fields"}
                      className="h-12 pl-11 pr-11"
                      placeholder="••••••••"
                      disabled={submitting}
                    />
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#6B7280] hover:bg-gray-100 hover:text-[#111827]"
                      aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                      disabled={submitting}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#6B7280]">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-[#1E3A5F] focus:ring-[#1E3A5F]"
                    disabled={submitting}
                  />
                  Se souvenir de mon courriel sur cet appareil
                </label>
              </div>

              <Button
                type="submit"
                variant="accent"
                size="lg"
                disabled={submitting}
                className="mt-6 w-full gap-2 shadow-md"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Connexion en cours…
                  </>
                ) : (
                  <>
                    <LogIn className="h-5 w-5" />
                    Accéder au tableau de bord
                  </>
                )}
              </Button>

              <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#9CA3AF]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                Accès réservé au personnel CMC Formation
              </p>
            </form>

            <Accordion type="single" collapsible className="mt-6 rounded-2xl border border-dashed border-[#1E3A5F]/25 bg-white px-4">
              <AccordionItem value="demo" className="border-0">
                <AccordionTrigger className="py-4 text-sm text-[#6B7280] hover:no-underline">
                  Comptes de démonstration (environnement test)
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2 pb-2">
                    {demoAccounts.map((acc) => (
                      <li key={acc.email}>
                        <button
                          type="button"
                          onClick={() => fillDemo(acc)}
                          className="w-full rounded-xl border border-gray-100 bg-[#F9FAFB] px-4 py-3 text-left transition-colors hover:border-[#1E3A5F]/20 hover:bg-[#1E3A5F]/5"
                        >
                          <span className="text-sm font-semibold text-[#111827]">
                            {acc.label}
                          </span>
                          {acc.name && (
                            <span className="mt-0.5 block text-xs text-[#6B7280]">
                              {acc.name}
                            </span>
                          )}
                          <span className="mt-1 block font-mono text-[11px] text-[#9CA3AF]">
                            {acc.email}
                          </span>
                          <span className="mt-1 block text-[10px] text-[#9CA3AF]">
                            {acc.hint}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p className="pb-2 text-[10px] leading-relaxed text-[#9CA3AF]">
                    En production, ces comptes doivent être remplacés par des identifiants
                    sécurisés créés dans Rôles & permissions.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] transition-colors hover:text-[#1E3A5F]"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour au site public
            </Link>
          </div>
        </div>
      </main>

    </div>
  );
}
