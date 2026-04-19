import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const CONTACT_INBOX = "danbouss22@gmail.com";

type DevisPayload = {
  nom: string;
  entreprise?: string;
  email: string;
  telephone: string;
  service: string;
  date?: string;
  lieu?: string;
  budget?: string;
  message: string;
};

function normalize(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function parsePayload(body: unknown): DevisPayload | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const payload = body as Record<string, unknown>;
  const parsed: DevisPayload = {
    nom: normalize(payload.nom),
    entreprise: normalize(payload.entreprise),
    email: normalize(payload.email),
    telephone: normalize(payload.telephone),
    service: normalize(payload.service),
    date: normalize(payload.date),
    lieu: normalize(payload.lieu),
    budget: normalize(payload.budget),
    message: normalize(payload.message),
  };

  if (!parsed.nom || !parsed.email || !parsed.telephone || !parsed.service || !parsed.message) {
    return null;
  }

  return parsed;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getMailerConfig() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM ?? user;

  if (!host || Number.isNaN(port) || !user || !pass || !from) {
    return null;
  }

  return {
    transport: {
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    },
    from,
  };
}

function createPlainTextMessage(data: DevisPayload) {
  return [
    "Nouvelle demande de devis BRAVETY LIVE PRO",
    "",
    `Nom: ${data.nom}`,
    `Entreprise: ${data.entreprise || "-"}`,
    `Email: ${data.email}`,
    `Téléphone: ${data.telephone}`,
    `Service: ${data.service}`,
    `Date estimée: ${data.date || "-"}`,
    `Lieu: ${data.lieu || "-"}`,
    `Budget: ${data.budget || "-"}`,
    "",
    "Message:",
    data.message,
  ].join("\n");
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function createHtmlMessage(data: DevisPayload) {
  const rows = [
    ["Nom", data.nom],
    ["Entreprise", data.entreprise || "-"],
    ["Email", data.email],
    ["Téléphone", data.telephone],
    ["Service", data.service],
    ["Date estimée", data.date || "-"],
    ["Lieu", data.lieu || "-"],
    ["Budget", data.budget || "-"],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 10px;font-weight:600;">${escapeHtml(label)}</td><td style="padding:6px 10px;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#101828;">
      <h2 style="margin:0 0 12px;">Nouvelle demande de devis BRAVETY LIVE PRO</h2>
      <table style="border-collapse:collapse;">${rows}</table>
      <h3 style="margin:18px 0 8px;">Message</h3>
      <p style="white-space:pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `;
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const payload = parsePayload(body);

    if (!payload) {
      return NextResponse.json(
        { ok: false, error: "Champs obligatoires manquants." },
        { status: 400 },
      );
    }

    if (!isValidEmail(payload.email)) {
      return NextResponse.json({ ok: false, error: "Adresse email invalide." }, { status: 400 });
    }

    const config = getMailerConfig();
    if (!config) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Configuration SMTP manquante. Ajoutez SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS et SMTP_FROM.",
        },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport(config.transport);
    await transporter.sendMail({
      from: config.from,
      to: CONTACT_INBOX,
      replyTo: payload.email,
      subject: `[Site] Nouvelle demande de devis - ${payload.nom}`,
      text: createPlainTextMessage(payload),
      html: createHtmlMessage(payload),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Erreur envoi devis:", error);
    return NextResponse.json(
      { ok: false, error: "Impossible d'envoyer la demande pour le moment." },
      { status: 500 },
    );
  }
}
