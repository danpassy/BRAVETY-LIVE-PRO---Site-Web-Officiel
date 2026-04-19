import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Wrench } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  achievements,
  brand,
  processSteps,
  references,
  services,
} from "@/lib/site-data";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
      <section className="pt-12 pb-14 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="fade-up" style={{ ["--delay" as string]: "50ms" }}>
            <p className="inline-flex rounded-full bg-[var(--brand-surface)] px-3 py-1 text-xs font-semibold tracking-[0.14em] text-[var(--brand-primary)] uppercase">
              Expert audio événementiel au Gabon
            </p>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-[0.95] tracking-tight text-[var(--brand-ink)] sm:text-5xl lg:text-6xl">
              BLivePro qui transforme vos événements en expériences mémorables.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--brand-muted)] text-balance">
              {brand.name} accompagne institutions, entreprises et organisateurs avec une approche
              technique rigoureuse: événementiel, maintenance et fabrication de systèmes audio
              professionnels.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contact">
                  Demander un devis
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`https://wa.me/${brand.whatsappNumber}`} target="_blank" rel="noreferrer">
                  WhatsApp direct
                </a>
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <article
              className="fade-up overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)]"
              style={{ ["--delay" as string]: "140ms" }}
            >
              <Image
                src={brand.heroImage}
                alt="BRAVETY LIVE PRO en prestation"
                width={1200}
                height={800}
                className="h-[260px] w-full object-cover sm:h-[300px]"
                priority
              />
            </article>

            <Card className="fade-up overflow-hidden bg-[var(--panel-bg)]" style={{ ["--delay" as string]: "210ms" }}>
              <CardHeader>
                <CardTitle>Pourquoi BRAVETY LIVE PRO</CardTitle>
                <CardDescription>
                  Une expertise terrain orientée fiabilité, performance et résultat client.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-[var(--brand-primary)]" />
                  <p className="text-sm leading-6 text-[var(--brand-muted)]">
                    Références institutionnelles et événements à fort enjeu.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Wrench className="mt-0.5 h-5 w-5 text-[var(--brand-primary)]" />
                  <p className="text-sm leading-6 text-[var(--brand-muted)]">
                    Capacité complète: déploiement live, maintenance et conception sur mesure.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[var(--brand-primary)]" />
                  <p className="text-sm leading-6 text-[var(--brand-muted)]">
                    Parcours client simple pour obtenir un devis rapide et clair.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="fade-up py-12" style={{ ["--delay" as string]: "120ms" }}>
        <SectionHeading
          eyebrow="Crédibilité"
          title="Des références qui rassurent avant même le premier appel"
          description="Une présence reconnue sur des événements institutionnels, corporate et privés à l'échelle nationale."
        />
        <div className="mt-6 flex flex-wrap gap-3">
          {references.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--brand-border)] bg-[var(--panel-bg)] px-4 py-2 text-sm text-[var(--brand-ink)]"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section id="services" className="py-12 scroll-mt-28">
        <SectionHeading
          eyebrow="Services"
          title="Une offre professionnelle sur toute la chaîne audio"
          description="Trois pôles complémentaires pour répondre aux besoins opérationnels, techniques et stratégiques."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <Card
              key={service.slug}
              className="fade-up overflow-hidden"
              style={{ ["--delay" as string]: `${120 + index * 70}ms` }}
            >
              <Image
                src={service.image}
                alt={service.title}
                width={1000}
                height={700}
                className="h-44 w-full object-cover"
              />
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.summary}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-[var(--brand-muted)]">
                  {service.bullets.slice(0, 3).map((bullet) => (
                    <li key={bullet}>• {bullet}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-7">
          <Button asChild variant="outline">
            <Link href="/services">Voir le détail des services</Link>
          </Button>
        </div>
      </section>

      <section id="realisations" className="py-12 scroll-mt-28">
        <SectionHeading
          eyebrow="Réalisations"
          title="Des projets menés avec rigueur et résultat"
          description="Chaque intervention est cadrée pour garantir la clarté sonore, la stabilité technique et l'impact événementiel."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {achievements.map((item, index) => (
            <article
              key={item.title}
              className="fade-up overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)]"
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
                <p className="mt-2 text-sm leading-6 text-[var(--brand-muted)]">{item.result}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7">
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href="/realisations">Voir la page Réalisations</Link>
            </Button>
            <Button asChild>
              <Link href="/galerie">Voir toutes les photos/vidéos</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <SectionHeading eyebrow="Méthode" title="Un process lisible pour aller vite sans compromis" />
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className="fade-up rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-5"
              style={{ ["--delay" as string]: `${100 + index * 70}ms` }}
            >
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--brand-primary)] uppercase">
                Étape {index + 1}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-[var(--brand-ink)]">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--brand-muted)]">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="a-propos" className="py-12 scroll-mt-28">
        <SectionHeading
          eyebrow="À propos"
          title="Une culture audio centrée sur la précision et l'impact"
          description="BRAVETY LIVE PRO s'est construit autour d'une idée simple: livrer une expérience sonore fiable, claire et adaptée au contexte de chaque client."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <article className="overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)]">
            <Image
              src={brand.founderImage}
              alt="Fondateur BRAVETY LIVE PRO"
              width={1000}
              height={1200}
              className="h-[360px] w-full object-cover"
            />
          </article>
          <article className="rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-bg)] p-6">
            <h3 className="text-xl font-semibold text-[var(--brand-ink)]">Vision</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--brand-muted)]">
              Positionner l&#39;expertise audio professionnelle locale au niveau des standards
              internationaux, avec une exécution fiable sur chaque projet.
            </p>
            <div className="mt-5">
              <Button asChild variant="outline">
                <Link href="/a-propos">Voir la page À propos</Link>
              </Button>
            </div>
          </article>
        </div>
      </section>

      <section
        id="contact"
        className="fade-up scroll-mt-28 rounded-3xl border border-[var(--brand-border)] bg-[linear-gradient(135deg,#0e6998,#0f2333)] px-6 py-9 text-white sm:px-10"
        style={{ ["--delay" as string]: "140ms" }}
      >
        <h2 className="font-[family-name:var(--font-display)] text-3xl leading-tight tracking-tight sm:text-4xl">
          Besoin d&#39;une solution audio fiable pour votre prochain projet ?
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/90 sm:text-base">
          Décrivez votre besoin en 2 minutes: nous revenons avec une proposition claire et
          actionnable.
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
              Échanger sur WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
