"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const storageKey = "fjkm-theme";

const getPreferredTheme = (): Theme =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(storageKey);
    const initialTheme =
      savedTheme === "light" || savedTheme === "dark" ? savedTheme : getPreferredTheme();

    document.documentElement.dataset.theme = initialTheme;
    setTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(storageKey, nextTheme);
    setTheme(nextTheme);
  };

  return (
    <button
      className="grid size-10 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-0 text-[var(--foreground)] hover:border-[var(--muted)]"
      type="button"
      aria-label="Basculer le mode sombre"
      aria-pressed={theme === "dark"}
      title={theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"}
      onClick={toggleTheme}
    >
      {theme === "dark" ? (
        <svg
          className="size-[19px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
          aria-hidden="true"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ) : (
        <svg
          className="size-[19px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
          aria-hidden="true"
          viewBox="0 0 24 24"
        >
          <path d="M12 3a6 6 0 0 0 9 7.5A9 9 0 1 1 12 3Z" />
        </svg>
      )}
    </button>
  );
}
