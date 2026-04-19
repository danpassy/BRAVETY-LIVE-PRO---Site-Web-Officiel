"use client";

import { Laptop, Moon, Sun } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

type Theme = "light" | "dark";
type ThemePreference = "system" | "light" | "dark";

function subscribeToSystemTheme(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const listener = () => onStoreChange();

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }

  mediaQuery.addListener(listener);
  return () => mediaQuery.removeListener(listener);
}

function getSystemThemeSnapshot(): Theme {
  if (typeof window === "undefined") {
    return "dark";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
  const [preference, setPreference] = useState<ThemePreference>("system");
  const systemTheme = useSyncExternalStore<Theme>(
    subscribeToSystemTheme,
    getSystemThemeSnapshot,
    () => "dark",
  );
  const activeTheme: Theme = preference === "system" ? systemTheme : preference;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", activeTheme);
  }, [activeTheme]);

  function toggleTheme() {
    setPreference((current) => {
      if (current === "system") {
        return "light";
      }
      if (current === "light") {
        return "dark";
      }
      return "system";
    });
  }

  const title =
    preference === "system"
      ? "Mode automatique (réglage de l'appareil)"
      : activeTheme === "dark"
        ? "Mode nuit forcé"
        : "Mode jour forcé";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)]/75 text-[var(--brand-ink)] transition hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] md:h-auto md:w-auto md:gap-2 md:px-3 md:py-2 md:text-xs md:font-semibold"
      aria-label="Basculer entre mode automatique, mode jour et mode nuit"
      title={title}
    >
      {preference === "system" ? (
        <Laptop className="h-3.5 w-3.5 md:h-4 md:w-4" />
      ) : activeTheme === "dark" ? (
        <Moon className="h-3.5 w-3.5 md:h-4 md:w-4" />
      ) : (
        <Sun className="h-3.5 w-3.5 md:h-4 md:w-4" />
      )}
      <span className="hidden md:inline">
        {preference === "system"
          ? "Auto"
          : activeTheme === "dark"
            ? "Nuit"
            : "Jour"}
      </span>
    </button>
  );
}
