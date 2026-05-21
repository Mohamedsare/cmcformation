"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GalleryGrid() {
  const [filter, setFilter] = useState("Tous");
  const [lightbox, setLightbox] = useState<(typeof galleryItems)[0] | null>(null);

  const filtered = useMemo(() => {
    if (filter === "Tous") return galleryItems;
    return galleryItems.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98]",
              filter === cat
                ? "bg-[#1E3A5F] text-white shadow-md"
                : "border border-gray-200 bg-white text-[#6B7280]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setLightbox(item)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl text-left shadow-md active:opacity-95 sm:hover:-translate-y-1 sm:hover:shadow-xl"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/20 to-transparent" />
            <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur">
              <ZoomIn className="h-5 w-5 text-white" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="font-display text-base font-bold text-white sm:text-lg">
                {item.title}
              </p>
              <p className="text-xs text-white/70 sm:text-sm">{item.category}</p>
            </div>
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/95 p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white active:bg-white/25 sm:right-4 sm:top-4"
            onClick={() => setLightbox(null)}
            aria-label="Fermer"
            style={{ top: "max(0.75rem, env(safe-area-inset-top))" }}
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="flex w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full sm:aspect-video">
              <Image
                src={lightbox.image}
                alt={lightbox.title}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
            <div className="bg-[#111827] px-4 py-4 text-white sm:px-6 sm:py-5">
              <p className="font-display text-lg font-bold sm:text-xl">{lightbox.title}</p>
              <p className="text-sm text-white/70">{lightbox.category}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
