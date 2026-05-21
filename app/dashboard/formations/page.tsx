"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Pencil, Plus, Search, Trash2, ZoomIn } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/shell";
import { FormationFormDialog } from "@/components/dashboard/formation-form-dialog";
import {
  FormationTaxonomyManager,
  FormationTaxonomyTrigger,
} from "@/components/dashboard/formation-taxonomy-manager";
import { Can } from "@/components/dashboard/can";
import {
  DataTable,
  DataTableHeader,
  DataTableBody,
  dashboardTableClass,
  formationColumnClass,
  formationNameCellClass,
  Th,
  Td,
} from "@/components/dashboard/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/components/dashboard/toast";
import type { Formation } from "@/data/formations";
import { cn, formatFCFA } from "@/lib/utils";
import { useDashboardPagination } from "@/hooks/use-dashboard-pagination";
import { useFormationCatalog } from "@/hooks/use-formation-catalog";
import { DashboardPagination } from "@/components/dashboard/dashboard-pagination";

export default function FormationsAdminPage() {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const {
    ready,
    formations: list,
    categories,
    domains,
    upsertFormation,
    deleteFormation,
    upsertCategory,
    deleteCategory,
    upsertDomain,
    deleteDomain,
  } = useFormationCatalog();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [taxonomyOpen, setTaxonomyOpen] = useState(false);
  const [editFormation, setEditFormation] = useState<Formation | null>(null);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [deleteTarget, setDeleteTarget] = useState<Formation | null>(null);
  const [imagePreview, setImagePreview] = useState<Formation | null>(null);

  function categoryLabel(id: string) {
    return categories.find((c) => c.id === id)?.label ?? id;
  }

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setSearch(q);
  }, [searchParams]);

  const filtered = list.filter(
    (f) =>
      !search ||
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.domain.toLowerCase().includes(search.toLowerCase()) ||
      f.slug.includes(search.toLowerCase())
  );

  const {
    page,
    setPage,
    pageItems,
    totalPages,
    totalItems,
    rangeStart,
    rangeEnd,
  } = useDashboardPagination(filtered, [search]);

  function openCreate() {
    setEditFormation(null);
    setDialogMode("create");
    setDialogOpen(true);
  }

  function openEdit(f: Formation) {
    setEditFormation(f);
    setDialogMode("edit");
    setDialogOpen(true);
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    const name = deleteTarget.name;
    deleteFormation(deleteTarget.slug);
    if (editFormation?.slug === deleteTarget.slug) {
      setDialogOpen(false);
      setEditFormation(null);
    }
    setDeleteTarget(null);
    toast({
      title: "Formation supprimée",
      description: `« ${name} » a été retirée du catalogue.`,
    });
  }

  function handleSave(formation: Formation, previousSlug?: string) {
    upsertFormation(formation, previousSlug);
  }

  if (!ready) {
    return (
      <DashboardShell title="Catalogue formations" subtitle="Chargement…">
        <p className="text-sm text-[#6B7280]">Chargement du catalogue…</p>
      </DashboardShell>
    );
  }

  const catalogState = { formations: list, categories, domains };

  return (
    <DashboardShell
      title="Catalogue formations"
      subtitle={`${list.length} filières — gestion du catalogue`}
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            <Input
              placeholder="Rechercher une formation..."
              className="h-11 rounded-xl pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Can permission="formations.edit">
            <div className="flex flex-wrap gap-2">
              <FormationTaxonomyTrigger onClick={() => setTaxonomyOpen(true)} />
              <Button variant="accent" onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Nouvelle formation
              </Button>
            </div>
          </Can>
        </div>

        <DataTable>
          <table className={dashboardTableClass}>
            <DataTableHeader>
              <Th>Formation</Th>
              <Th>Domaine</Th>
              <Th>Catégorie</Th>
              <Th>Durée</Th>
              <Th>Coût total</Th>
              <Th>Inscription</Th>
              <Th>Tranches</Th>
              <Th className="text-right">Actions</Th>
            </DataTableHeader>
            <DataTableBody>
              {pageItems.length === 0 ? (
                <tr>
                  <Td colSpan={8} centered className="py-12 text-[#6B7280]">
                    Aucune formation ne correspond à votre recherche.
                  </Td>
                </tr>
              ) : (
                pageItems.map((f) => (
                  <tr key={f.slug} className="hover:bg-[#F9FAFB]/80">
                    <Td className={formationColumnClass}>
                      <div className="flex items-start gap-3">
                        {f.image ? (
                          <button
                            type="button"
                            onClick={() => setImagePreview(f)}
                            className="group relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-gray-100 ring-2 ring-transparent transition-all hover:ring-[#1E3A5F]/30 focus-visible:outline-none focus-visible:ring-[#1E3A5F]"
                            aria-label={`Aperçu — ${f.name}`}
                            title="Voir l'image"
                          >
                            <Image
                              src={f.image}
                              alt=""
                              fill
                              className="object-cover transition-transform group-hover:scale-105"
                              sizes="48px"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/25">
                              <ZoomIn className="h-4 w-4 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                            </span>
                          </button>
                        ) : (
                          <div
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-[10px] text-[#9CA3AF]"
                            title="Aucune image"
                          >
                            —
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p
                            className={cn(
                              formationNameCellClass,
                              "font-semibold text-[#111827]"
                            )}
                            title={f.name}
                          >
                            {f.name}
                          </p>
                          <p className="break-all font-mono text-[10px] leading-snug text-[#6B7280]">
                            {f.slug}
                          </p>
                          {f.popular && (
                            <Badge className="mt-1 bg-[#F97316]/10 text-[10px] text-[#F97316] hover:bg-[#F97316]/10">
                              Populaire
                            </Badge>
                          )}
                        </div>
                      </div>
                    </Td>
                    <Td>
                      <span className="font-medium text-[#1E3A5F]">{f.domain}</span>
                    </Td>
                    <Td className="text-[#6B7280]">{categoryLabel(f.category)}</Td>
                    <Td className="text-[#6B7280]">{f.duration}</Td>
                    <Td className="font-bold text-[#F97316]">{formatFCFA(f.cost)}</Td>
                    <Td>{formatFCFA(f.inscription)}</Td>
                    <Td className="text-[#6B7280]">{f.tranches.length}</Td>
                    <Td align="right">
                      <div className="flex flex-wrap justify-end gap-1">
                        <Button variant="ghost" size="sm" className="gap-1" asChild>
                          <Link href={`/formations/${f.slug}`} target="_blank">
                            <ExternalLink className="h-3.5 w-3.5" />
                            Voir
                          </Link>
                        </Button>
                        <Can permission="formations.edit">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1"
                            onClick={() => openEdit(f)}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Modifier
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1 text-red-600 hover:bg-red-50 hover:text-red-700"
                            onClick={() => setDeleteTarget(f)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Supprimer
                          </Button>
                        </Can>
                      </div>
                    </Td>
                  </tr>
                ))
              )}
            </DataTableBody>
          </table>
        </DataTable>

        <DashboardPagination
          currentPage={page}
          totalPages={totalPages}
          totalItems={totalItems}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          onPageChange={setPage}
          itemLabel="formations"
        />
      </div>

      <FormationFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        formation={editFormation}
        mode={dialogMode}
        categories={categories}
        domains={domains}
        existingSlugs={list.map((f) => f.slug)}
        onSave={handleSave}
      />

      <Can permission="formations.edit">
        <FormationTaxonomyManager
          open={taxonomyOpen}
          onOpenChange={setTaxonomyOpen}
          state={catalogState}
          onUpsertCategory={upsertCategory}
          onDeleteCategory={deleteCategory}
          onUpsertDomain={upsertDomain}
          onDeleteDomain={deleteDomain}
        />
      </Can>

      <Dialog
        open={!!imagePreview}
        onOpenChange={(open) => !open && setImagePreview(null)}
      >
        <DialogContent className="max-w-md gap-0 overflow-hidden p-0 sm:max-w-lg">
          {imagePreview?.image && (
            <>
              <div className="relative mx-auto aspect-[4/3] w-full max-h-[280px] bg-gray-100 sm:max-h-[320px]">
                <Image
                  src={imagePreview.image}
                  alt={imagePreview.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 512px) 90vw"
                  priority
                />
              </div>
              <div className="space-y-1 border-t border-gray-100 px-5 py-4">
                <DialogHeader className="space-y-1 text-left">
                  <DialogTitle className="text-base">{imagePreview.name}</DialogTitle>
                  <DialogDescription>
                    {imagePreview.domain} · {categoryLabel(imagePreview.category)}
                  </DialogDescription>
                </DialogHeader>
                <Button variant="outline" size="sm" className="mt-3 w-full" asChild>
                  <Link href={`/formations/${imagePreview.slug}`} target="_blank">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Voir la fiche publique
                  </Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Supprimer cette formation ?</DialogTitle>
            <DialogDescription>
              {deleteTarget && (
                <>
                  Vous allez retirer <strong>{deleteTarget.name}</strong> du catalogue
                  administrateur. La page publique ne sera plus listée tant que la formation
                  n&apos;existe pas dans les données du site.
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Annuler
            </Button>
            <Button
              className="bg-red-600 text-white hover:bg-red-700"
              onClick={confirmDelete}
            >
              <Trash2 className="h-4 w-4" />
              Supprimer définitivement
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardShell>
  );
}
