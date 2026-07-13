import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { achievements } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "Découvrez des réalisations en événementiel, maintenance, location et conception de systèmes audio professionnels.",
  alternates: {
    canonical: "/realisations",
  },
  keywords: [
    "réalisations sonorisation Gabon",
    "portfolio événementiel Libreville",
    "projets audio professionnels Gabon",
  ],
};

export default function RealisationsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Réalisations"
        title="Projets récents et résultats obtenus"
        description="Une sélection de projets représentatifs du niveau d'exigence technique et opérationnel de BRAVETY LIVE PRO."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {achievements.map((achievement, index) => (
          <article
            key={achievement.title}
            className="fade-up overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)]"
            style={{ ["--delay" as string]: `${80 + index * 70}ms` }}
          >
            <Image
              src={achievement.image}
              alt={achievement.title}
              width={1000}
              height={700}
              className="h-48 w-full object-cover"
            />
            <div className="p-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                {achievement.type}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-[var(--brand-ink)]">
                {achievement.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--brand-muted)]">
                {achievement.result}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8">
        <Button asChild>
          <Link href="/galerie">Voir toutes nos photos/vidéos en vrac</Link>
        </Button>
      </div>
    </div>
  );
}
