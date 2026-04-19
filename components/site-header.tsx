"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { brand, navItems } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const sectionByPath: Record<string, string> = {
    "/services": "#services",
    "/realisations": "#realisations",
    "/contact": "#contact",
    "/a-propos": "#a-propos",
  };
  const activeSectionItem = navItems.find(
    (item) => sectionByPath[item.href] === `#${activeSection}`,
  );

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const ids = ["services", "realisations", "a-propos", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) {
      return;
    }

    let rafId: number | null = null;

    function computeActiveSection() {
      const markerY = window.scrollY + 150 + window.innerHeight * 0.15;
      let nextSection: string | null = null;

      for (const section of sections) {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        if (markerY >= top && markerY < bottom) {
          nextSection = section.id;
          break;
        }
      }

      if (window.scrollY < 180) {
        nextSection = null;
      } else if (!nextSection) {
        const lastSection = sections[sections.length - 1];
        if (markerY >= lastSection.offsetTop) {
          nextSection = lastSection.id;
        } else {
          nextSection = sections[0].id;
        }
      }

      setActiveSection((prev) => (prev === nextSection ? prev : nextSection));
      rafId = null;
    }

    function requestCompute() {
      if (rafId !== null) {
        return;
      }
      rafId = window.requestAnimationFrame(computeActiveSection);
    }

    requestCompute();
    window.addEventListener("scroll", requestCompute, { passive: true });
    window.addEventListener("resize", requestCompute);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", requestCompute);
      window.removeEventListener("resize", requestCompute);
    };
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-[color:var(--brand-bg)]/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="inline-flex items-center rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-soft)] p-2 shadow-[0_10px_24px_-18px_rgba(12,36,52,0.65)] transition group-hover:border-[var(--brand-primary)]">
            <Image
              src={brand.logoMark}
              alt={`${brand.name} logo`}
              width={30}
              height={30}
              className="rounded-md md:hidden"
              priority
            />
            <Image
              src={brand.logoPrimary}
              alt={`${brand.name} logo principal`}
              width={180}
              height={42}
              className="hidden h-auto w-auto max-w-[180px] rounded-md md:block"
              priority
            />
          </span>
          <p className="text-xs text-[var(--brand-muted)] transition-colors group-hover:text-[var(--brand-primary)] md:hidden">
            BLivePro
          </p>
        </Link>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--brand-border)] bg-[var(--panel-soft)] text-[var(--brand-ink)] transition hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => {
              const targetHref =
                pathname === "/" && sectionByPath[item.href]
                  ? sectionByPath[item.href]
                  : item.href;
              const anchorHash = sectionByPath[item.href];
              const active =
                pathname === "/"
                  ? item.href === "/"
                    ? !activeSection
                    : anchorHash
                      ? activeSection === anchorHash.slice(1)
                      : false
                  : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={targetHref}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    active
                      ? "text-[var(--brand-primary)]"
                      : "text-[var(--brand-muted)] hover:text-[var(--brand-ink)]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className="rounded-full bg-[var(--brand-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-primary-dark)]"
          >
            Demander un devis
          </Link>
        </div>
      </div>

      {mobileMenuOpen ? (
        <nav className="border-t border-white/70 px-3 py-3 md:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => {
              const targetHref =
                pathname === "/" && sectionByPath[item.href]
                  ? sectionByPath[item.href]
                  : item.href;
              const anchorHash = sectionByPath[item.href];
              const active =
                pathname === "/"
                  ? item.href === "/"
                    ? !activeSection
                    : anchorHash
                      ? activeSection === anchorHash.slice(1)
                      : false
                  : pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={targetHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-sm font-semibold transition-colors",
                    active
                      ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white"
                      : "border-[var(--brand-border)] bg-[var(--panel-soft)] text-[var(--brand-ink)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}

      {pathname === "/" && activeSectionItem ? (
        <div className="border-t border-white/60 px-4 py-1.5 text-xs font-semibold tracking-[0.08em] text-[var(--brand-primary)] uppercase sm:px-6 lg:px-8">
          Section actuelle: {activeSectionItem.label}
        </div>
      ) : null}
    </header>
  );
}
