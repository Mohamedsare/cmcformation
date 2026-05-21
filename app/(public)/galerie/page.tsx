import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { PageHero } from "@/components/shared/page-hero";

export default function GaleriePage() {
  return (
    <>
      <PageHero
        title="Galerie"
        subtitle="Découvrez l'univers de CMC Formation Koudougou en images."
      />
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
