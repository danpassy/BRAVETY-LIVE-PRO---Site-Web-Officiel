import type { Metadata } from "next";
import Image from "next/image";

import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { processSteps, services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services audio professionnels",
  description:
    "Vente, location, prestations événementielles, maintenance/réparation et conception/fabrication de systèmes audio professionnels.",
  alternates: {
    canonical: "/services",
  },
  keywords: [
    "services sonorisation Gabon",
    "vente matériel événementiel Gabon",
    "location enceintes professionnelles Gabon",
    "location baffles Gabon",
    "prestation événementielle Libreville",
    "maintenance audio Gabon",
    "fabrication système audio Gabon",
  ],
};

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Services"
        title="Une expertise audio complète pour institutions et entreprises"
        description="Chaque service est structuré pour sécuriser la qualité sonore, la fiabilité des équipements et la réussite opérationnelle."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {services.map((service, index) => (
          <Card
            key={service.slug}
            className="fade-up overflow-hidden"
            style={{ ["--delay" as string]: `${70 + index * 90}ms` }}
          >
            <Image
              src={service.image}
              alt={service.title}
              width={1000}
              height={700}
              className="h-48 w-full object-cover"
            />
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
              <CardDescription>{service.summary}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm leading-6 text-[var(--brand-muted)]">
                {service.bullets.map((bullet) => (
                  <li key={bullet}>• {bullet}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mt-14 rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)] p-6 sm:p-8">
        <SectionHeading
          eyebrow="Process"
          title="Comment nous intervenons"
          description="Un cadre clair pour livrer vite, bien, et avec un niveau de fiabilité constant."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {processSteps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-4"
            >
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                Étape {index + 1}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[var(--brand-ink)]">{step.title}</h3>
              <p className="mt-1 text-sm leading-6 text-[var(--brand-muted)]">{step.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
