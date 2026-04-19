import type { Metadata } from "next";

import { BackToTop } from "@/components/back-to-top";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { brand } from "@/lib/site-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bravetylivepro.com"),
  icons: {
    icon: brand.logoMark,
    shortcut: brand.logoMark,
    apple: brand.logoMark,
  },
  title: {
    default: `${brand.name} | Audio Professionnel au Gabon`,
    template: `%s | ${brand.name}`,
  },
  description:
    "Prestations événementielles, maintenance et fabrication de systèmes audio professionnels au Gabon. Demandez un devis rapide.",
  openGraph: {
    title: `${brand.name} | Audio Professionnel au Gabon`,
    description:
      "Expert audio événementiel, maintenance et conception de systèmes professionnels.",
    siteName: brand.name,
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: brand.ogImage,
        width: 1200,
        height: 630,
        alt: `${brand.name} couverture`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} | Audio Professionnel au Gabon`,
    description:
      "Expert audio événementiel, maintenance et conception de systèmes professionnels.",
    images: [brand.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased" data-theme="dark" suppressHydrationWarning>
      <body className="min-h-full bg-[var(--brand-bg)] text-[var(--brand-ink)]">
        <ScrollReveal />
        <div className="relative min-h-screen overflow-x-clip">
          <div className="pointer-events-none absolute -top-20 -right-[7.5rem] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,173,58,0.35),rgba(255,173,58,0))]" />
          <div className="pointer-events-none absolute top-56 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(13,111,163,0.26),rgba(13,111,163,0))]" />

          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <BackToTop />
          <WhatsAppFab />
        </div>
      </body>
    </html>
  );
}
