"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, LogIn, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/dashboard/auth-provider";
import { siteConfig } from "@/data/site";
import { ADMIN_USER, DEFAULT_STAFF_MEMBERS } from "@/lib/auth/defaults";

export default function ConnexionPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const ok = login(email, password);
    if (ok) {
      router.replace("/dashboard");
    } else {
      setError("Courriel ou mot de passe incorrect.");
    }
  }

  const demoAccounts = [
    {
      label: "Administrateur",
      email: ADMIN_USER.email,
      password: ADMIN_USER.password,
      hint: "Accès complet + rôles & permissions",
    },
    ...DEFAULT_STAFF_MEMBERS.map((m) => ({
      label: m.jobTitle,
      email: m.email,
      password: m.password,
      hint: `${m.permissions.length} droits délégués`,
    })),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#0f1729] via-[#1E3A5F] to-[#0f1729]">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 py-12">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="relative block h-14 w-14 overflow-hidden rounded-xl bg-white p-1 shadow-lg">
              <Image src={siteConfig.logo} alt="" fill className="object-cover" sizes="56px" />
            </span>
          </Link>
          <h1 className="mt-6 font-display text-2xl font-bold text-white">
            Connexion — Tableau de bord
          </h1>
          <p className="mt-2 text-sm text-white/70">{siteConfig.name}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white p-6 shadow-2xl sm:p-8"
        >
          {error && (
            <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[#111827]">
                Courriel
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 pl-10"
                  placeholder="vous@cmcformation.bf"
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-[#111827]">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]"
                  aria-label={showPassword ? "Masquer" : "Afficher"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <Button type="submit" variant="accent" size="lg" className="mt-6 w-full gap-2">
            <LogIn className="h-5 w-5" />
            Se connecter
          </Button>
        </form>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/60">
            Comptes de démonstration
          </p>
          <ul className="mt-3 space-y-3">
            {demoAccounts.map((acc) => (
              <li key={acc.email}>
                <button
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword(acc.password);
                    setError("");
                  }}
                  className="w-full rounded-xl bg-white/10 px-4 py-3 text-left text-sm text-white transition-colors hover:bg-white/15"
                >
                  <span className="font-semibold">{acc.label}</span>
                  <span className="mt-0.5 block font-mono text-xs text-white/70">
                    {acc.email}
                  </span>
                  <span className="mt-1 block text-[10px] text-white/50">{acc.hint}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-center text-sm text-white/50">
          <Link href="/" className="underline hover:text-white">
            Retour au site public
          </Link>
        </p>
      </div>
    </div>
  );
}
