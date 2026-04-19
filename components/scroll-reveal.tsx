"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".fade-up"));

    root.classList.remove("reveal-ready");

    if (targets.length === 0) {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    if (typeof window.IntersectionObserver === "undefined") {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            element.classList.add("is-visible");
          } else {
            element.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: "0px 0px -5% 0px",
      },
    );

    targets.forEach((target) => {
      if (target.querySelector("img, video")) {
        target.classList.add("fade-media");
      }

      const rect = target.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.98 && rect.bottom > 0;
      if (inView) {
        target.classList.add("is-visible");
      } else {
        target.classList.remove("is-visible");
      }
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, [pathname]);

  return null;
}
