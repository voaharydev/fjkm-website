"use client";

import { MoonIcon, SunMediumIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      className="animated-border-button animated-icon-button grid size-10 cursor-pointer place-items-center bg-transparent p-0 text-foreground"
      type="button"
      aria-label="Basculer le mode sombre"
      aria-pressed={isDark}
      title={isDark ? "Activer le mode clair" : "Activer le mode sombre"}
      onClick={toggleTheme}
    >
      {isDark ? (
        <SunMediumIcon className="size-[19px]" aria-hidden="true" />
      ) : (
        <MoonIcon className="size-[19px]" aria-hidden="true" />
      )}
    </button>
  );
}
