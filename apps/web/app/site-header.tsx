"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/historique", label: "Historique" },
  { href: "/branches", label: "Branches" },
  { href: "/calendrier", label: "Calendrier" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-[var(--border)] bg-[var(--background)]/75 backdrop-blur-2xl supports-[backdrop-filter]:bg-[var(--background)]/65">
      <div className="mx-auto flex min-h-20 w-[min(1120px,calc(100%_-_32px))] items-center justify-between gap-6">
        <Link className="flex items-center gap-2.5 whitespace-nowrap" href="/">
          <span className="grid size-8 place-items-center rounded-sm bg-[var(--foreground)] text-[11px] font-black text-[var(--background)]">
            FJ
          </span>
          <span className="text-xl font-extrabold leading-none">FJKM Quebec</span>
        </Link>

        <div className="hidden flex-1 items-center justify-end gap-8 md:flex">
          <nav
            className="flex items-center gap-6"
            aria-label="Navigation principale"
          >
            {navigation.map((item) => {
              const isActive =
                item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

              return (
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className={`text-base font-medium leading-none transition-colors ${
                    isActive
                      ? "text-[var(--primary)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                  key={item.href}
                  href={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="grid size-10 place-items-center rounded-full text-[var(--foreground)] hover:bg-[var(--surface)]"
            type="button"
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setIsMenuOpen((current) => !current);
            }}
          >
            {isMenuOpen ? (
              <svg
                className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <nav
        className={`mx-auto w-[min(1120px,calc(100%_-_32px))] overflow-hidden transition-[max-height,padding] duration-200 md:hidden ${
          isMenuOpen ? "max-h-72 pb-4" : "max-h-0 pb-0"
        }`}
        id="mobile-navigation"
        aria-label="Navigation principale mobile"
      >
        <div className="grid gap-1 py-2">
          {navigation.map((item) => {
            const isActive =
              item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={`rounded-xl px-4 py-3 text-base font-semibold leading-none transition-colors ${
                  isActive
                    ? "text-[var(--primary)]"
                    : "text-[var(--muted)] hover:bg-[var(--background)] hover:text-[var(--foreground)]"
                }`}
                key={item.href}
                href={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
