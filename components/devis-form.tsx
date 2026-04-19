"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";

type FormState = {
  nom: string;
  entreprise: string;
  email: string;
  telephone: string;
  service: string;
  date: string;
  lieu: string;
  budget: string;
  message: string;
};

const initialState: FormState = {
  nom: "",
  entreprise: "",
  email: "",
  telephone: "",
  service: "",
  date: "",
  lieu: "",
  budget: "",
  message: "",
};

export function DevisForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        throw new Error(
          data?.error ?? "Impossible d'envoyer la demande pour le moment. Réessayez plus tard.",
        );
      }

      setFeedback("Votre demande a été envoyée. Nous revenons vers vous rapidement.");
      setForm(initialState);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erreur de soumission.";
      setFeedback(message);
    } finally {
      setLoading(false);
    }
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-sm">
          <span className="font-medium text-[var(--brand-ink)]">Nom complet *</span>
          <input
            required
            value={form.nom}
            onChange={(event) => update("nom", event.target.value)}
            className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--panel-soft)] px-3 py-2 text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-primary)]"
          />
        </label>

        <label className="space-y-1 text-sm">
          <span className="font-medium text-[var(--brand-ink)]">Entreprise</span>
          <input
            value={form.entreprise}
            onChange={(event) => update("entreprise", event.target.value)}
            className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--panel-soft)] px-3 py-2 text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-primary)]"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-sm">
          <span className="font-medium text-[var(--brand-ink)]">Email *</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--panel-soft)] px-3 py-2 text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-primary)]"
          />
        </label>

        <label className="space-y-1 text-sm">
          <span className="font-medium text-[var(--brand-ink)]">Téléphone *</span>
          <input
            required
            value={form.telephone}
            onChange={(event) => update("telephone", event.target.value)}
            className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--panel-soft)] px-3 py-2 text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-primary)]"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-sm">
          <span className="font-medium text-[var(--brand-ink)]">Service recherché *</span>
          <select
            required
            value={form.service}
            onChange={(event) => update("service", event.target.value)}
            className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--panel-soft)] px-3 py-2 text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-primary)]"
          >
            <option value="">Sélectionner</option>
            <option value="Evenementiel">Prestations événementielles</option>
            <option value="Maintenance">Maintenance & réparation</option>
            <option value="Conception">Conception & fabrication</option>
          </select>
        </label>

        <label className="space-y-1 text-sm">
          <span className="font-medium text-[var(--brand-ink)]">Date estimée</span>
          <input
            type="date"
            value={form.date}
            onChange={(event) => update("date", event.target.value)}
            className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--panel-soft)] px-3 py-2 text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-primary)]"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-sm">
          <span className="font-medium text-[var(--brand-ink)]">Lieu</span>
          <input
            value={form.lieu}
            onChange={(event) => update("lieu", event.target.value)}
            className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--panel-soft)] px-3 py-2 text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-primary)]"
          />
        </label>

        <label className="space-y-1 text-sm">
          <span className="font-medium text-[var(--brand-ink)]">Budget indicatif</span>
          <input
            value={form.budget}
            onChange={(event) => update("budget", event.target.value)}
            className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--panel-soft)] px-3 py-2 text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-primary)]"
            placeholder="Ex: 1 500 000 FCFA"
          />
        </label>
      </div>

      <label className="space-y-1 text-sm">
        <span className="font-medium text-[var(--brand-ink)]">Votre besoin *</span>
        <textarea
          required
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          className="min-h-[7.5rem] w-full rounded-xl border border-[var(--brand-border)] bg-[var(--panel-soft)] px-3 py-2 text-[var(--brand-ink)] outline-none transition focus:border-[var(--brand-primary)]"
          placeholder="Décrivez le contexte, vos contraintes et votre objectif."
        />
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg" disabled={loading}>
          {loading ? "Envoi en cours..." : "Envoyer la demande"}
        </Button>
        {feedback ? <p className="text-sm text-[var(--brand-muted)]">{feedback}</p> : null}
      </div>
    </form>
  );
}
