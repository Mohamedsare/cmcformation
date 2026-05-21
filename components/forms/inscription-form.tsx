"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formations } from "@/data/formations";
import { inscriptionMessage, whatsappLink } from "@/lib/whatsapp";

export function InscriptionForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formation, setFormation] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    level: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const selected = formations.find((f) => f.slug === formation);
    const msg = inscriptionMessage(selected?.name);
    return (
      <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-[#16A34A]/40 bg-gradient-to-b from-[#16A34A]/5 to-white px-6 py-12 text-center sm:px-10">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#16A34A]/15">
          <CheckCircle2 className="h-9 w-9 text-[#16A34A]" />
        </div>
        <h3 className="mt-6 text-2xl font-bold text-[#111827]">
          Demande préparée !
        </h3>
        <p className="mt-3 max-w-md text-[#6B7280] leading-relaxed">
          Contactez CMC Formation par WhatsApp pour finaliser votre inscription
          {selected ? ` à la formation « ${selected.name} »` : ""}.
        </p>
        <Button variant="whatsapp" size="lg" className="mt-8 min-w-[220px]" asChild>
          <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-5 w-5" />
            Ouvrir WhatsApp
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[#111827]">
            Nom complet <span className="text-[#F97316]">*</span>
          </label>
          <Input
            id="name"
            required
            placeholder="Ex. Ouedraogo Jean"
            className="h-12"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-[#111827]">
            Téléphone WhatsApp <span className="text-[#F97316]">*</span>
          </label>
          <Input
            id="phone"
            required
            type="tel"
            placeholder="+226 70 00 00 00"
            className="h-12"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#111827]">
            Email <span className="font-normal text-[#6B7280]">(optionnel)</span>
          </label>
          <Input
            id="email"
            type="email"
            placeholder="votre@email.com"
            className="h-12"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="city" className="mb-2 block text-sm font-semibold text-[#111827]">
            Ville <span className="text-[#F97316]">*</span>
          </label>
          <Input
            id="city"
            required
            placeholder="Ex. Koudougou"
            className="h-12"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="level" className="mb-2 block text-sm font-semibold text-[#111827]">
            Niveau d&apos;étude <span className="text-[#F97316]">*</span>
          </label>
          <Input
            id="level"
            required
            placeholder="Ex. Bac, BEPC, Licence…"
            className="h-12"
            value={form.level}
            onChange={(e) => setForm({ ...form, level: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-[#111827]">
            Formation souhaitée <span className="text-[#F97316]">*</span>
          </label>
          <Select required value={formation} onValueChange={setFormation}>
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Sélectionnez une formation" />
            </SelectTrigger>
            <SelectContent>
              {formations.map((f) => (
                <SelectItem key={f.slug} value={f.slug}>
                  {f.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-semibold text-[#111827]">
            Message <span className="font-normal text-[#6B7280]">(optionnel)</span>
          </label>
          <Textarea
            id="message"
            placeholder="Précisez vos disponibilités ou questions…"
            className="min-h-[120px] resize-none"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>
      </div>

      <Button
        type="submit"
        variant="accent"
        size="lg"
        className="h-14 w-full text-base shadow-lg shadow-[#F97316]/25"
      >
        <Send className="h-5 w-5" />
        Envoyer ma demande
      </Button>
      <p className="text-center text-xs text-[#6B7280]">
        En soumettant, vous serez invité à finaliser via WhatsApp — aucune donnée
        n&apos;est envoyée à un serveur.
      </p>
    </form>
  );
}
