import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";

import { DevisForm } from "@/components/devis-form";
import { SectionHeading } from "@/components/section-heading";
import { brand } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact & devis",
  description:
    "Contactez BRAVETY LIVE PRO et envoyez votre demande de devis audio professionnel.",
  alternates: {
    canonical: "/contact",
  },
  keywords: [
    "devis sonorisation Gabon",
    "contact prestataire événementiel Libreville",
    "devis audio professionnel Gabon",
  ],
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Parlons de votre projet"
        description="Remplissez le formulaire pour recevoir une proposition adaptée à vos contraintes et vos objectifs."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <aside className="rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)] p-6">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--brand-ink)]">
            Coordonnées
          </h2>

          <div className="mt-5 space-y-4 text-sm text-[var(--brand-muted)]">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-[var(--brand-primary)]" />
              <span>{brand.city}</span>
            </p>
            <p className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-[var(--brand-primary)]" />
              <span>{brand.phone}</span>
            </p>
            <p className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-[var(--brand-primary)]" />
              <span>{brand.email}</span>
            </p>
            <p className="flex items-start gap-3">
              <Clock3 className="mt-0.5 h-4 w-4 text-[var(--brand-primary)]" />
              <span>Lundi à samedi, 08:00 - 19:00</span>
            </p>
          </div>

          <a
            href={`https://wa.me/${brand.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-[#06361a] transition hover:brightness-95"
          >
            Ouvrir WhatsApp
          </a>
        </aside>

        <section className="rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)] p-6">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--brand-ink)]">
            Demande de devis rapide
          </h2>
          <p className="mt-2 text-sm leading-6 text-[var(--brand-muted)]">
            Plus votre brief est précis, plus la réponse sera utile.
          </p>
          <div className="mt-5">
            <DevisForm />
          </div>
        </section>
      </div>
    </div>
  );
}
