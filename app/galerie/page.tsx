import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { brand, galleryImages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Galerie photos & vidéos",
  description:
    "Retrouvez toutes les photos et vidéos BRAVETY LIVE PRO sur une page galerie dédiée.",
  alternates: {
    canonical: "/galerie",
  },
  keywords: [
    "photos sonorisation Gabon",
    "vidéos prestations événementielles Libreville",
    "galerie audio professionnel Gabon",
  ],
};

export default function GaleriePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Galerie"
        title="Photos et vidéos en vrac"
        description="Un aperçu direct de nos prestations terrain, installations et réalisations techniques."
      />

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {galleryImages.map((image, index) => (
          <article
            key={image}
            className="fade-up mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)]"
            style={{ ["--delay" as string]: `${80 + index * 55}ms` }}
          >
            <Image
              src={image}
              alt={`Galerie BRAVETY LIVE PRO ${index + 1}`}
              width={1000}
              height={1200}
              className="h-auto w-full object-cover"
            />
          </article>
        ))}
      </div>

      <section className="mt-12 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--brand-ink)]">
          Espace vidéos
        </h2>
        <p className="mt-2 text-sm leading-7 text-[var(--brand-muted)]">
          Les vidéos seront publiées ici au fur et à mesure. En attendant, vous pouvez demander un extrait via WhatsApp.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild>
            <a href={`https://wa.me/${brand.whatsappNumber}`} target="_blank" rel="noreferrer">
              Demander des vidéos
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/realisations">Retour aux réalisations</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
