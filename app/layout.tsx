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
  alternates: {
    canonical: "/",
  },
  keywords: [
    "sonorisation Gabon",
    "sonorisation Libreville",
    "prestataire événementiel Gabon",
    "vente matériel événementiel Gabon",
    "vente enceintes professionnelles Gabon",
    "location enceintes professionnelles Gabon",
    "location baffles Gabon",
    "location câbles audio Gabon",
    "scène événementielle Gabon",
    "prestation audio professionnelle Gabon",
    "location matériel sonorisation Gabon",
    "maintenance audio professionnelle Gabon",
    "fabrication enceinte acoustique Gabon",
    "ingénieur son Gabon",
    "BRAVETY LIVE PRO",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "GA-1",
    "geo.placename": "Libreville",
    "geo.position": "0.3901;9.4544",
    ICBM: "0.3901, 9.4544",
  },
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
    "Vente, location, sonorisation événementielle, maintenance et fabrication de systèmes audio professionnels au Gabon. Demandez un devis rapide.",
  openGraph: {
    title: `${brand.name} | Audio Professionnel au Gabon`,
    description:
      "Vente, location, organisation son, maintenance et conception de systèmes audio professionnels.",
    siteName: brand.name,
    url: "https://bravetylivepro.com",
    locale: "fr_GA",
    alternateLocale: ["fr_FR"],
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
      "Vente, location, sonorisation événementielle, maintenance et conception de systèmes professionnels.",
    images: [brand.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeInitScript = `(() => {
    try {
      const savedTheme = window.localStorage.getItem("theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", savedTheme);
        return;
      }
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
    } catch {}
  })();`;

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: brand.name,
    description:
      "Vente, location, sonorisation événementielle, maintenance et fabrication de systèmes audio professionnels au Gabon.",
    url: "https://bravetylivepro.com",
    image: `https://bravetylivepro.com${brand.ogImage}`,
    telephone: brand.phone,
    email: brand.email,
    areaServed: [
      {
        "@type": "Country",
        name: "Gabon",
      },
      {
        "@type": "City",
        name: "Libreville",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Libreville",
      addressCountry: "GA",
    },
    sameAs: [brand.designer.instagram, `https://wa.me/${brand.whatsappNumber}`],
    serviceType: [
      "Sonorisation événementielle",
      "Vente de matériel événementiel",
      "Location de matériel audio",
      "Organisation son pour événements",
      "Maintenance audio professionnelle",
      "Conception et fabrication de systèmes audio",
    ],
  };

  return (
    <html
      lang="fr"
      className="h-full antialiased"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full bg-[var(--brand-bg)] text-[var(--brand-ink)]">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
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
