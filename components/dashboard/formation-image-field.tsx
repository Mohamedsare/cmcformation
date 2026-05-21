"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImageIcon, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** Affiches déjà présentes dans public/images/formation */
export const FORMATION_STOCK_IMAGES = [
  "/images/formation/conduite-engins-lourds.png",
  "/images/formation/mecanique-engins-lourds.png",
  "/images/formation/electricite-batiment.png",
  "/images/formation/electricite-automobile.png",
  "/images/formation/panneau-solaire.png",
  "/images/formation/processus-traitement-minerais.png",
  "/images/formation/mine-exploitation.png",
  "/images/formation/forage.png",
  "/images/formation/dynamitage.png",
  "/images/formation/hsse.png",
  "/images/formation/niveleuse.png",
  "/images/formation/technicien-laboratoire-ALT.png",
] as const;

const MAX_FILE_BYTES = 2 * 1024 * 1024;

interface FormationImageFieldProps {
  value: string;
  onChange: (url: string) => void;
  slugHint?: string;
  label?: string;
}

function isDataUrl(src: string) {
  return src.startsWith("data:");
}

export function FormationImageField({
  value,
  onChange,
  slugHint,
  label = "Affiche de la formation",
}: FormationImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  function handleFile(file: File | undefined) {
    if (!file) return;
    setUploadError(null);
    if (!file.type.startsWith("image/")) {
      setUploadError("Choisissez un fichier image (JPG, PNG, WebP).");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setUploadError("Image trop lourde (max. 2 Mo).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onChange(reader.result);
    };
    reader.onerror = () => setUploadError("Impossible de lire le fichier.");
    reader.readAsDataURL(file);
  }

  function suggestFromSlug() {
    if (!slugHint?.trim()) return;
    onChange(`/images/formation/${slugHint.trim()}.png`);
  }

  return (
    <div className="space-y-3">
      <Label>{label}</Label>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div
          className={cn(
            "relative flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-[#F9FAFB] sm:h-44 sm:w-44",
            value && "border-solid border-[#1E3A5F]/20"
          )}
        >
          {value ? (
            <>
              {isDataUrl(value) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={value}
                  alt="Aperçu affiche"
                  className="h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={value}
                  alt="Aperçu affiche"
                  fill
                  className="object-cover"
                  sizes="176px"
                  onError={() => setUploadError("URL inaccessible — vérifiez le chemin.")}
                />
              )}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 bg-white/90 shadow hover:bg-white"
                onClick={() => {
                  onChange("");
                  setUploadError(null);
                }}
                aria-label="Retirer l'affiche"
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2 px-4 text-center text-[#9CA3AF]">
              <ImageIcon className="h-10 w-10" />
              <span className="text-xs">Aucune affiche</span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <div className="space-y-2">
            <Label htmlFor="fimage-url" className="text-xs text-[#6B7280]">
              URL ou chemin (dossier public)
            </Label>
            <Input
              id="fimage-url"
              value={isDataUrl(value) ? "" : value}
              onChange={(e) => {
                setUploadError(null);
                onChange(e.target.value);
              }}
              placeholder="/images/formation/mon-affiche.png"
              disabled={isDataUrl(value)}
            />
            {isDataUrl(value) && (
              <p className="text-xs text-[#6B7280]">
                Fichier importé (enregistré avec la formation). Supprimez pour saisir une URL.
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-1.5"
              onClick={() => inputRef.current?.click()}
            >
              <Upload className="h-4 w-4" />
              Importer une photo
            </Button>
            {slugHint && (
              <Button type="button" variant="outline" size="sm" onClick={suggestFromSlug}>
                Chemin par défaut
              </Button>
            )}
          </div>

          {uploadError && (
            <p className="text-xs font-medium text-red-600">{uploadError}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
          Bibliothèque d&apos;affiches
        </p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {FORMATION_STOCK_IMAGES.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setUploadError(null);
                onChange(src);
              }}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-lg ring-2 transition-all hover:ring-[#1E3A5F]/40",
                value === src ? "ring-[#F97316]" : "ring-transparent"
              )}
              title={src}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
