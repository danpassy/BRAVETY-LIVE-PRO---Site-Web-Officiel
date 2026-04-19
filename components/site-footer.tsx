import Image from "next/image";
import Link from "next/link";

import { brand, navItems } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--brand-border)] bg-[var(--panel-soft)]">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <span className="inline-flex rounded-2xl border border-[var(--brand-border)] bg-[var(--panel-soft)] p-2 shadow-[0_12px_24px_-20px_rgba(9,22,34,0.7)]">
            <Image
              src={brand.logoPrimary}
              alt={`${brand.name} logo`}
              width={136}
              height={30}
              className="h-auto w-[120px] rounded-md sm:w-[136px]"
            />
          </span>
          <p className="mt-3 text-sm leading-6 text-[var(--brand-muted)]">
            {brand.tagline}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--brand-muted)]">
            Navigation
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[var(--brand-ink)] hover:text-[var(--brand-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--brand-muted)]">
            Contact
          </p>
          <div className="mt-3 space-y-2 text-sm text-[var(--brand-ink)]">
            <p>{brand.city}</p>
            <p>{brand.phone}</p>
            <p>{brand.email}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 border-t border-[var(--brand-border)] px-4 py-4 text-xs text-[var(--brand-muted)] sm:px-6 lg:px-8">
        <p>
          Conception du site:{" "}
          <a
            href={brand.designer.instagram}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[var(--brand-primary)] hover:underline"
          >
            {brand.designer.handle}
          </a>
        </p>
      </div>
    </footer>
  );
}
