"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ListFieldEditor } from "./list-field-editor";
import { FormationImageField } from "./formation-image-field";
import { useToast } from "./toast";
import type { Formation } from "@/data/formations";
import {
  emptyFormValues,
  formValuesToFormation,
  formationToFormValues,
} from "@/lib/formation-catalog/mappers";
import { slugify } from "@/lib/formation-catalog/storage";
import type {
  FormationCategoryMeta,
  FormationDomainMeta,
  FormationFormValues,
} from "@/lib/formation-catalog/types";

interface FormationFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formation?: Formation | null;
  mode: "create" | "edit";
  categories: FormationCategoryMeta[];
  domains: FormationDomainMeta[];
  existingSlugs: string[];
  onSave: (formation: Formation, previousSlug?: string) => void;
}

function NumberListEditor({
  label,
  values,
  onChange,
}: {
  label: string;
  values: number[];
  onChange: (values: number[]) => void;
}) {
  const lines = values.join(", ");
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input
        value={lines}
        onChange={(e) => {
          const nums = e.target.value
            .split(/[,;\s]+/)
            .map((s) => Number(s.replace(/\D/g, "")))
            .filter((n) => !Number.isNaN(n) && n > 0);
          onChange(nums.length ? nums : []);
        }}
        placeholder="125000, 100000, 100000, 100000"
      />
      <p className="text-xs text-[#6B7280]">
        Montants des tranches en FCFA, séparés par des virgules.
      </p>
    </div>
  );
}

export function FormationFormDialog({
  open,
  onOpenChange,
  formation,
  mode,
  categories,
  domains,
  existingSlugs,
  onSave,
}: FormationFormDialogProps) {
  const { toast } = useToast();
  const [values, setValues] = useState<FormationFormValues>(() =>
    emptyFormValues(domains, categories)
  );

  const categoryLabels = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.label])),
    [categories]
  );

  useEffect(() => {
    if (!open) return;
    if (formation && mode === "edit") {
      setValues(formationToFormValues(formation, domains));
    } else {
      setValues(emptyFormValues(domains, categories));
    }
  }, [open, formation, mode, domains, categories]);

  function patch(partial: Partial<FormationFormValues>) {
    setValues((v) => ({ ...v, ...partial }));
  }

  function handleNameChange(name: string) {
    patch({
      name,
      ...(mode === "create" ? { slug: slugify(name) } : {}),
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!values.name.trim()) {
      toast({ title: "Intitulé requis" });
      return;
    }
    if (!values.domainId) {
      toast({ title: "Domaine requis" });
      return;
    }
    if (!values.categoryId) {
      toast({ title: "Catégorie requise" });
      return;
    }
    const slug = values.slug.trim() || slugify(values.name);
    const duplicate = existingSlugs.some(
      (s) => s === slug && s !== formation?.slug
    );
    if (duplicate) {
      toast({
        title: "Identifiant déjà utilisé",
        description: "Modifiez le slug ou le nom de la formation.",
      });
      return;
    }
    const built = formValuesToFormation(
      { ...values, slug },
      domains,
      formation ?? undefined
    );
    if (!built.tranches.length) {
      toast({ title: "Ajoutez au moins une tranche de paiement" });
      return;
    }
    if (!built.learnings.length || !built.careers.length) {
      toast({
        title: "Contenu incomplet",
        description: "Ajoutez des objectifs et des débouchés.",
      });
      return;
    }
    if (!built.image?.trim()) {
      toast({
        title: "Affiche requise",
        description: "Importez une photo ou choisissez une image dans la bibliothèque.",
      });
      return;
    }
    onSave(built, formation?.slug);
    toast({
      title: mode === "create" ? "Formation créée" : "Formation mise à jour",
      description: built.name,
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Nouvelle formation" : "Modifier la formation"}
          </DialogTitle>
          <DialogDescription>
            Fiche complète : tarifs, tranches, programme, débouchés et publication.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className="space-y-4 rounded-xl border border-gray-200 bg-[#F9FAFB]/50 p-4">
            <h3 className="font-semibold text-[#111827]">Informations générales</h3>
            <div className="space-y-2">
              <Label htmlFor="fname">Intitulé *</Label>
              <Input
                id="fname"
                value={values.name}
                onChange={(e) => handleNameChange(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fslug">Identifiant URL (slug)</Label>
                <Input
                  id="fslug"
                  value={values.slug}
                  onChange={(e) => patch({ slug: slugify(e.target.value) })}
                  placeholder="electricite-batiment"
                />
              </div>
              <div className="space-y-2">
                <Label>Catégorie *</Label>
                <Select
                  value={values.categoryId}
                  onValueChange={(v) => patch({ categoryId: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir…" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Domaine de formation *</Label>
              <Select
                value={values.domainId}
                onValueChange={(v) => patch({ domainId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choisir un domaine…" />
                </SelectTrigger>
                <SelectContent>
                  {domains.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.title} ({d.filterLabel})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fdesc">Description *</Label>
              <Textarea
                id="fdesc"
                value={values.description}
                onChange={(e) => patch({ description: e.target.value })}
                rows={4}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fduration">Durée *</Label>
              <Input
                id="fduration"
                value={values.duration}
                onChange={(e) => patch({ duration: e.target.value })}
                placeholder="06 à 12 mois"
                required
              />
            </div>

            <FormationImageField
              value={values.image}
              onChange={(image) => patch({ image })}
              slugHint={values.slug}
            />
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={values.popular}
                onChange={(e) => patch({ popular: e.target.checked })}
                className="h-4 w-4 rounded border-gray-300"
              />
              Mettre en avant (formation populaire)
            </label>
          </section>

          <section className="space-y-4 rounded-xl border border-gray-200 p-4">
            <h3 className="font-semibold text-[#111827]">Tarification (FCFA)</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="fcost">Coût total *</Label>
                <Input
                  id="fcost"
                  type="number"
                  min={0}
                  value={values.cost || ""}
                  onChange={(e) => patch({ cost: Number(e.target.value) })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="finsc">Inscription *</Label>
                <Input
                  id="finsc"
                  type="number"
                  min={0}
                  value={values.inscription || ""}
                  onChange={(e) => patch({ inscription: Number(e.target.value) })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Catégorie affichée</Label>
                <Input
                  readOnly
                  value={categoryLabels[values.categoryId] ?? "—"}
                  className="bg-gray-50"
                />
              </div>
            </div>
            <NumberListEditor
              label="Tranches de paiement *"
              values={values.tranches}
              onChange={(tranches) => patch({ tranches })}
            />
          </section>

          <section className="space-y-4 rounded-xl border border-gray-200 p-4">
            <h3 className="font-semibold text-[#111827]">Programme & débouchés</h3>
            <ListFieldEditor
              label="Ce que vous apprenez *"
              items={values.learnings}
              onChange={(learnings) => patch({ learnings })}
              placeholder="Compétence ou module"
            />
            <ListFieldEditor
              label="Débouchés métiers *"
              items={values.careers}
              onChange={(careers) => patch({ careers })}
              placeholder="Métier visé"
            />
            <ListFieldEditor
              label="Conditions d'admission"
              items={values.conditions}
              onChange={(conditions) => patch({ conditions })}
              placeholder="Condition"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="flevel">Niveau requis</Label>
                <Input
                  id="flevel"
                  value={values.level}
                  onChange={(e) => patch({ level: e.target.value })}
                  placeholder="De la 6e au Bac et plus"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fcert">Certificat délivré</Label>
                <Input
                  id="fcert"
                  value={values.certificate}
                  onChange={(e) => patch({ certificate: e.target.value })}
                  placeholder="Certificat professionnel"
                />
              </div>
            </div>
          </section>

          <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Annuler
            </Button>
            <Button type="submit" variant="accent">
              {mode === "create" ? "Créer la formation" : "Enregistrer"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
