import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Images,
  MessageCircle,
  PackageCheck,
  ShoppingCart,
  Speaker,
  Truck,
} from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import {
  achievements,
  brand,
  commercialPillars,
  equipmentCategories,
  eventTypes,
} from "@/lib/site-data";

const commercialIcons = [ShoppingCart, Speaker, PackageCheck];
const heroSignals = [
  { icon: Speaker, label: "Enceintes professionnelles (baffles), micros, régies" },
  { icon: Truck, label: "Livraison, installation et tests sur site" },
  { icon: CalendarCheck, label: "Mariages, conférences, meetings et cérémonies" },
];
const featuredEquipment = equipmentCategories.slice(0, 4);
const featuredEvents = eventTypes.slice(0, 4);
const galleryPreview = achievements.slice(0, 3);

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
      <section className="pt-7 pb-9 sm:pt-16 sm:pb-12">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="fade-up" style={{ ["--delay" as string]: "50ms" }}>
            <p className="inline-flex rounded-full bg-[var(--brand-surface)] px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[var(--brand-primary)] uppercase sm:text-xs">
              Vente, location et sonorisation événementielle
            </p>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-[2.65rem] leading-[0.95] tracking-tight text-[var(--brand-ink)] sm:text-5xl lg:text-6xl">
              Le son professionnel, installé et prêt pour votre événement.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--brand-muted)] text-balance sm:text-lg sm:leading-8">
              {brand.name} vous aide à choisir, louer ou acheter le bon matériel audio:
              enceintes professionnelles, micros, consoles, câblage et équipe technique pour une
              prestation fiable.
            </p>

            <div className="mt-6 grid gap-2">
              {heroSignals.map((signal) => {
                const Icon = signal.icon;
                return (
                  <div
                    key={signal.label}
                    className="flex min-h-12 items-center gap-3 rounded-xl border border-[var(--brand-border)] bg-[var(--panel-bg)] px-3 py-2 text-sm font-semibold text-[var(--brand-ink)]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[var(--brand-highlight)]" />
                    <span>{signal.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/contact">
                  Demander un devis
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="/galerie">
                  Voir la galerie
                  <Images className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="lg" className="w-full sm:w-auto">
                <a href={`https://wa.me/${brand.whatsappNumber}`} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>

          <div className="fade-up space-y-4" style={{ ["--delay" as string]: "140ms" }}>
            <article
              className="overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)]"
            >
              <Image
                src={brand.heroImage}
                alt="BRAVETY LIVE PRO en prestation"
                width={1200}
                height={800}
                className="h-[230px] w-full object-cover sm:h-[320px]"
                priority
              />
              <div className="grid grid-cols-3 divide-x divide-[var(--brand-border)] border-t border-[var(--brand-border)] text-center">
                {["Vente", "Location", "Prestation"].map((item) => (
                  <p
                    key={item}
                    className="px-2 py-3 text-xs font-semibold text-[var(--brand-ink)] sm:text-sm"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="py-9">
        <SectionHeading
          eyebrow="Votre besoin"
          title="Acheter, louer ou confier la sonorisation"
          description="Dites-nous le lieu, le nombre d'invités et le type d'événement. Nous proposons le matériel adapté, sans vous perdre dans des détails inutiles."
        />
        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {commercialPillars.map((pillar, index) => {
            const Icon = commercialIcons[index] ?? CheckCircle2;
            return (
              <article
                key={pillar.title}
                className="fade-up rounded-xl border border-[var(--brand-border)] bg-[var(--panel-bg)] p-5"
                style={{ ["--delay" as string]: `${90 + index * 70}ms` }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-surface)] text-[var(--brand-primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[var(--brand-ink)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--brand-muted)]">{pillar.text}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-2">
          <article className="rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5">
            <h3 className="text-lg font-semibold text-[var(--brand-ink)]">Matériel demandé</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {featuredEquipment.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--brand-border)] bg-[var(--panel-bg)] px-3 py-2 text-sm font-medium text-[var(--brand-ink)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
          <article className="rounded-xl border border-[var(--brand-border)] bg-[var(--panel-bg)] p-5">
            <h3 className="text-lg font-semibold text-[var(--brand-ink)]">Événements fréquents</h3>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {featuredEvents.map((item) => (
                <span
                  key={item}
                  className="min-h-11 rounded-lg border border-[var(--brand-border)] bg-[var(--panel-soft)] px-3 py-2 text-sm font-semibold text-[var(--brand-ink)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section id="realisations" className="py-9 scroll-mt-28">
        <SectionHeading
          eyebrow="Aperçu terrain"
          title="Voyez le rendu avant de nous appeler"
          description="Quelques prestations récentes. La galerie montre davantage de photos et vidéos."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {galleryPreview.map((item, index) => (
            <article
              key={item.title}
              className="fade-up overflow-hidden rounded-xl border border-[var(--brand-border)] bg-[var(--panel-bg)]"
              style={{ ["--delay" as string]: `${120 + index * 70}ms` }}
            >
              <Image
                src={item.image}
                alt={item.title}
                width={1000}
                height={700}
                className="h-44 w-full object-cover"
              />
              <div className="p-5">
                <p className="text-xs font-semibold tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                  {item.type}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[var(--brand-ink)]">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/galerie">
              Ouvrir la galerie
              <Images className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/realisations">Voir les réalisations</Link>
          </Button>
        </div>
      </section>

      <section
        id="contact"
        className="fade-up mt-6 scroll-mt-28 rounded-2xl border border-[var(--brand-border)] bg-[linear-gradient(135deg,#0e6998,#0f2333)] px-6 py-9 text-white sm:px-10"
        style={{ ["--delay" as string]: "140ms" }}
      >
        <h2 className="font-[family-name:var(--font-display)] text-3xl leading-tight tracking-tight sm:text-4xl">
          Besoin d&#39;un devis rapide ?
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/90 sm:text-base">
          Envoyez la date, le lieu, le type d&#39;événement et le nombre de personnes. Nous revenons
          avec une proposition claire.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            className="bg-[var(--brand-highlight)] text-[#1f2a33] hover:bg-[#ffbf67]"
          >
            <Link href="/contact">Lancer ma demande</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-[var(--brand-ink)]"
          >
            <a href={`https://wa.me/${brand.whatsappNumber}`} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
