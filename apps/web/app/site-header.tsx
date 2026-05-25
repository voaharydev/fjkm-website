"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { href: "/", label: "Pejy fandraisana" },
  { href: "/historique", label: "Tantara" },
  { href: "/branches", label: "Sampana" },
  { href: "/calendrier", label: "Alimanaka" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-[color-mix(in_srgb,var(--border)_54%,transparent)] bg-[color-mix(in_srgb,var(--background)_88%,var(--surface))]/90 backdrop-blur-2xl supports-[backdrop-filter]:bg-[color-mix(in_srgb,var(--background)_82%,var(--surface))]/82">
      <div className="mx-auto flex min-h-20 w-[min(1120px,calc(100%_-_48px))] items-center justify-between gap-6 sm:w-[min(1120px,calc(100%_-_32px))]">
        <Link className="flex items-center gap-2.5 whitespace-nowrap" href="/">
          <span className="grid size-8 place-items-center bg-primary text-[11px] font-black text-primary-foreground">
            FJ
          </span>
          <span className="text-xl font-extrabold leading-none tracking-[-0.01em] text-foreground">
            FJKM Quebec
          </span>
        </Link>

        <div className="hidden flex-1 items-center justify-end gap-8 md:flex">
          <nav className="flex items-center gap-6" aria-label="Navigation principale">
            {navigation.map((item) => {
              const isActive =
                item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

              return (
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-sm font-bold leading-none transition-colors after:absolute after:inset-x-0 after:-bottom-2 after:h-1 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:shadow-[0_0_0_1px_color-mix(in_srgb,var(--primary)_24%,transparent)] after:transition-transform ${
                    isActive
                      ? "text-foreground after:scale-x-100"
                      : "text-muted hover:text-foreground"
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
            className="animated-border-button animated-icon-button grid size-10 place-items-center text-foreground"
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
        className={`mx-auto w-[min(1120px,calc(100%_-_48px))] overflow-hidden transition-[max-height,padding] duration-200 sm:w-[min(1120px,calc(100%_-_32px))] md:hidden ${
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
                className={`px-4 py-3 text-base font-semibold leading-none transition-colors ${
                  isActive
                    ? "bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] text-foreground"
                    : "text-muted hover:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] hover:text-foreground"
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
