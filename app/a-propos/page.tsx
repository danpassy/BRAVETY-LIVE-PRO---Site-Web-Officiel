import type { Metadata } from "next";
import Image from "next/image";

import { SectionHeading } from "@/components/section-heading";
import { brand } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez la vision et l'approche technique de BRAVETY LIVE PRO.",
  alternates: {
    canonical: "/a-propos",
  },
  keywords: [
    "à propos BRAVETY LIVE PRO",
    "expert sonorisation Gabon",
    "ingénierie audio Libreville",
  ],
};

export default function AproposPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="À propos"
        title="Une culture audio centrée sur la précision et l'impact"
        description={`${brand.name} s'est construit autour d'une idée simple: livrer une expérience sonore fiable, claire et adaptée au contexte de chaque client.`}
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <article className="overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)]">
          <Image
            src={brand.founderImage}
            alt="Fondateur BRAVETY LIVE PRO"
            width={1000}
            height={1200}
            className="h-[420px] w-full object-cover"
          />
        </article>

        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-1">
        <article className="rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)] p-5">
          <h3 className="text-xl font-semibold text-[var(--brand-ink)]">Vision</h3>
          <p className="mt-2 text-sm leading-6 text-[var(--brand-muted)]">
            Positionner l&#39;expertise audio professionnelle locale au niveau des standards internationaux.
          </p>
        </article>

        <article className="rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)] p-5">
          <h3 className="text-xl font-semibold text-[var(--brand-ink)]">Méthode</h3>
          <p className="mt-2 text-sm leading-6 text-[var(--brand-muted)]">
            Diagnostic rigoureux, déploiement maîtrisé et amélioration continue sur chaque mission.
          </p>
        </article>

        <article className="rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)] p-5">
          <h3 className="text-xl font-semibold text-[var(--brand-ink)]">Engagement</h3>
          <p className="mt-2 text-sm leading-6 text-[var(--brand-muted)]">
            Assurer la qualité d&#39;écoute, la stabilité technique et la sérénité opérationnelle des équipes clientes.
          </p>
        </article>
        </div>
      </div>
    </div>
  );
}
