"use client";

import { useState } from "react";
import { FolderTree, Layers, Pencil, Plus, Trash2 } from "lucide-react";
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
import { useToast } from "./toast";
import { slugify } from "@/lib/formation-catalog/storage";
import {
  countFormationsUsingCategory,
  countFormationsUsingDomain,
} from "@/lib/formation-catalog/mappers";
import type {
  FormationCatalogState,
  FormationCategoryMeta,
  FormationDomainMeta,
} from "@/lib/formation-catalog/types";

interface FormationTaxonomyManagerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  state: FormationCatalogState;
  onUpsertCategory: (category: FormationCategoryMeta) => void;
  onDeleteCategory: (id: string) => void;
  onUpsertDomain: (domain: FormationDomainMeta) => void;
  onDeleteDomain: (id: string) => void;
}

export function FormationTaxonomyManager({
  open,
  onOpenChange,
  state,
  onUpsertCategory,
  onDeleteCategory,
  onUpsertDomain,
  onDeleteDomain,
}: FormationTaxonomyManagerProps) {
  const { toast } = useToast();
  const [tab, setTab] = useState<"domains" | "categories">("domains");

  const [editingCategory, setEditingCategory] = useState<FormationCategoryMeta | null>(
    null
  );
  const [catLabel, setCatLabel] = useState("");
  const [catDesc, setCatDesc] = useState("");

  const [editingDomain, setEditingDomain] = useState<FormationDomainMeta | null>(null);
  const [domTitle, setDomTitle] = useState("");
  const [domFilter, setDomFilter] = useState("");
  const [domDesc, setDomDesc] = useState("");
  const [domImage, setDomImage] = useState("");

  function resetCategoryForm() {
    setEditingCategory(null);
    setCatLabel("");
    setCatDesc("");
  }

  function resetDomainForm() {
    setEditingDomain(null);
    setDomTitle("");
    setDomFilter("");
    setDomDesc("");
    setDomImage("");
  }

  function startEditCategory(c: FormationCategoryMeta) {
    setEditingCategory(c);
    setCatLabel(c.label);
    setCatDesc(c.description ?? "");
    setTab("categories");
  }

  function startEditDomain(d: FormationDomainMeta) {
    setEditingDomain(d);
    setDomTitle(d.title);
    setDomFilter(d.filterLabel);
    setDomDesc(d.description);
    setDomImage(d.image ?? "");
    setTab("domains");
  }

  function saveCategory(e: React.FormEvent) {
    e.preventDefault();
    const label = catLabel.trim();
    if (!label) return;
    const id = editingCategory?.id ?? slugify(label);
    if (
      !editingCategory &&
      state.categories.some((c) => c.id === id)
    ) {
      toast({
        title: "Catégorie existante",
        description: "Cet identifiant est déjà utilisé.",
      });
      return;
    }
    onUpsertCategory({ id, label, description: catDesc.trim() || undefined });
    toast({
      title: editingCategory ? "Catégorie mise à jour" : "Catégorie créée",
      description: label,
    });
    resetCategoryForm();
  }

  function saveDomain(e: React.FormEvent) {
    e.preventDefault();
    const title = domTitle.trim();
    const filterLabel = domFilter.trim();
    if (!title || !filterLabel) return;
    const id = editingDomain?.id ?? slugify(filterLabel);
    if (!editingDomain && state.domains.some((d) => d.id === id)) {
      toast({
        title: "Domaine existant",
        description: "Cet identifiant est déjà utilisé.",
      });
      return;
    }
    onUpsertDomain({
      id,
      title,
      filterLabel,
      description: domDesc.trim(),
      image: domImage.trim() || undefined,
    });
    toast({
      title: editingDomain ? "Domaine mis à jour" : "Domaine créé",
      description: title,
    });
    resetDomainForm();
  }

  function tryDeleteCategory(id: string) {
    const used = countFormationsUsingCategory(state, id);
    if (used > 0) {
      toast({
        title: "Suppression impossible",
        description: `${used} formation(s) utilisent cette catégorie.`,
      });
      return;
    }
    onDeleteCategory(id);
    toast({ title: "Catégorie supprimée" });
    if (editingCategory?.id === id) resetCategoryForm();
  }

  function tryDeleteDomain(id: string) {
    const used = countFormationsUsingDomain(state, id);
    if (used > 0) {
      toast({
        title: "Suppression impossible",
        description: `${used} formation(s) utilisent ce domaine.`,
      });
      return;
    }
    onDeleteDomain(id);
    toast({ title: "Domaine supprimé" });
    if (editingDomain?.id === id) resetDomainForm();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Catégories & domaines</DialogTitle>
          <DialogDescription>
            Gérez les catégories et domaines utilisés lors de la création d&apos;une formation.
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 border-b border-gray-100 pb-2">
          <button
            type="button"
            onClick={() => setTab("domains")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "domains"
                ? "bg-[#1E3A5F] text-white"
                : "bg-gray-100 text-[#6B7280]"
            }`}
          >
            <FolderTree className="mr-1.5 inline h-4 w-4" />
            Domaines ({state.domains.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("categories")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "categories"
                ? "bg-[#1E3A5F] text-white"
                : "bg-gray-100 text-[#6B7280]"
            }`}
          >
            <Layers className="mr-1.5 inline h-4 w-4" />
            Catégories ({state.categories.length})
          </button>
        </div>

        {tab === "domains" ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <form onSubmit={saveDomain} className="space-y-3 rounded-xl border border-gray-200 p-4">
              <p className="font-semibold text-[#111827]">
                {editingDomain ? "Modifier le domaine" : "Nouveau domaine"}
              </p>
              <div className="space-y-2">
                <Label>Titre affiché</Label>
                <Input
                  value={domTitle}
                  onChange={(e) => setDomTitle(e.target.value)}
                  placeholder="Électricité & énergie"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Filtre catalogue (libellé court)</Label>
                <Input
                  value={domFilter}
                  onChange={(e) => setDomFilter(e.target.value)}
                  placeholder="Électricité"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={domDesc}
                  onChange={(e) => setDomDesc(e.target.value)}
                  rows={3}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Image (URL, optionnel)</Label>
                <Input
                  value={domImage}
                  onChange={(e) => setDomImage(e.target.value)}
                  placeholder="/images/domaine-formation/..."
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" variant="accent" className="flex-1">
                  {editingDomain ? "Mettre à jour" : "Créer"}
                </Button>
                {editingDomain && (
                  <Button type="button" variant="outline" onClick={resetDomainForm}>
                    Annuler
                  </Button>
                )}
              </div>
            </form>
            <ul className="max-h-[360px] space-y-2 overflow-y-auto">
              {state.domains.map((d) => (
                <li
                  key={d.id}
                  className="flex items-start justify-between gap-2 rounded-xl border border-gray-100 bg-[#F9FAFB] p-3"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#111827]">{d.title}</p>
                    <p className="text-xs text-[#6B7280]">
                      Filtre : {d.filterLabel} · {countFormationsUsingDomain(state, d.id)}{" "}
                      formation(s)
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => startEditDomain(d)}
                      aria-label="Modifier"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-red-600"
                      onClick={() => tryDeleteDomain(d.id)}
                      aria-label="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <form
              onSubmit={saveCategory}
              className="space-y-3 rounded-xl border border-gray-200 p-4"
            >
              <p className="font-semibold text-[#111827]">
                {editingCategory ? "Modifier la catégorie" : "Nouvelle catégorie"}
              </p>
              <div className="space-y-2">
                <Label>Libellé</Label>
                <Input
                  value={catLabel}
                  onChange={(e) => setCatLabel(e.target.value)}
                  placeholder="Technique"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Description (optionnel)</Label>
                <Textarea
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  rows={2}
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" variant="accent" className="flex-1">
                  {editingCategory ? "Mettre à jour" : "Créer"}
                </Button>
                {editingCategory && (
                  <Button type="button" variant="outline" onClick={resetCategoryForm}>
                    Annuler
                  </Button>
                )}
              </div>
            </form>
            <ul className="max-h-[360px] space-y-2 overflow-y-auto">
              {state.categories.map((c) => (
                <li
                  key={c.id}
                  className="flex items-start justify-between gap-2 rounded-xl border border-gray-100 bg-[#F9FAFB] p-3"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#111827]">{c.label}</p>
                    <p className="text-xs text-[#6B7280]">
                      ID : {c.id} · {countFormationsUsingCategory(state, c.id)} formation(s)
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => startEditCategory(c)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-red-600"
                      onClick={() => tryDeleteCategory(c.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function FormationTaxonomyTrigger({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <Button type="button" variant="outline" onClick={onClick} className="gap-1.5">
      <FolderTree className="h-4 w-4" />
      Catégories & domaines
    </Button>
  );
}
