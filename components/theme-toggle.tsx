"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const themeListeners = new Set<() => void>();

function getThemeSnapshot(): Theme {
  if (typeof document !== "undefined") {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }
  return "dark";
}

function subscribeToTheme(onStoreChange: () => void) {
  themeListeners.add(onStoreChange);
  return () => themeListeners.delete(onStoreChange);
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  window.localStorage.setItem("theme", theme);
  themeListeners.forEach((listener) => listener());
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, () => "dark");

  function toggleTheme() {
    applyTheme(theme === "dark" ? "light" : "dark");
  }

  const title = theme === "dark" ? "Passer en mode jour" : "Passer en mode nuit";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative z-10 inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)]/75 text-[var(--brand-ink)] transition hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] lg:h-auto lg:w-auto lg:gap-2 lg:px-3 lg:py-2 lg:text-xs lg:font-semibold"
      aria-label={title}
      title={title}
    >
      {theme === "dark" ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
      <span className="hidden lg:inline">{theme === "dark" ? "Nuit" : "Jour"}</span>
    </button>
  );
}
