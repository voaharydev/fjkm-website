"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { href: "/", label: "Tongasoa" },
  { href: "/historique", label: "Tantara" },
  { href: "/branches", label: "Sampana" },
  { href: "/calendrier", label: "Alimanaka" },
];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

function BrandLink() {
  return (
    <Link className="flex items-center gap-3 whitespace-nowrap" href="/">
      <Image
        src="/images/fjkm-icon.png"
        alt="FJKM Quebec"
        width={48}
        height={48}
        className="size-10 shrink-0 object-contain sm:size-12"
        priority
      />
      <span className="text-lg font-bold leading-none text-foreground sm:text-xl">FJKM Quebec</span>
    </Link>
  );
}

function NavigationLinks({
  pathname,
  variant = "desktop",
}: {
  pathname: string;
  variant?: "desktop" | "mobile";
}) {
  return navigation.map((item) => {
    const isActive = isActivePath(pathname, item.href);

    return (
      <Link
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "font-semibold transition-colors",
          variant === "desktop"
            ? "relative px-1 py-2 text-sm leading-none after:absolute after:inset-x-1 after:-bottom-2 after:h-0.5 after:origin-center after:scale-x-0 after:bg-primary after:transition-transform after:duration-200"
            : "border-l-2 px-4 py-3 text-base leading-none",
          isActive ? "text-foreground" : "text-muted hover:text-foreground",
          variant === "desktop" && isActive && "text-primary after:scale-x-100",
          variant === "desktop" &&
            !isActive &&
            "after:bg-[color-mix(in_srgb,var(--foreground)_18%,transparent)] hover:after:scale-x-100",
          variant === "mobile" &&
            isActive &&
            "border-transparent bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] text-foreground",
          variant === "mobile" &&
            !isActive &&
            "border-transparent hover:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)]"
        )}
        key={item.href}
        href={item.href}
      >
        {item.label}
      </Link>
    );
  });
}

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
      aria-hidden="true"
      viewBox="0 0 24 24"
    >
      {isOpen ? (
        <>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="subtle-shadow fixed inset-x-0 top-0 z-20 border-b border-[color-mix(in_srgb,var(--border)_54%,transparent)] bg-[color-mix(in_srgb,var(--background)_88%,var(--surface))]/90 backdrop-blur-2xl supports-[backdrop-filter]:bg-[color-mix(in_srgb,var(--background)_82%,var(--surface))]/82">
      <div className="mx-auto flex min-h-16 w-[calc(100%_-_32px)] min-w-0 items-center justify-between gap-4 md:min-h-20 md:w-[min(1120px,calc(100%_-_48px))] md:gap-6 lg:w-[min(1120px,calc(100%_-_32px))]">
        <BrandLink />

        <div className="hidden flex-1 items-center justify-end gap-8 md:flex">
          <nav className="flex items-center gap-6" aria-label="Navigation principale">
            <NavigationLinks pathname={pathname} />
          </nav>
          <ThemeToggle />
        </div>

        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="animated-border-button animated-icon-button grid size-10 place-items-center text-foreground max-[700px]:min-w-10"
            type="button"
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setIsMenuOpen((current) => !current);
            }}
          >
            <MenuIcon isOpen={isMenuOpen} />
          </button>
        </div>
      </div>

      <nav
        className={cn(
          "mx-auto w-[min(1120px,calc(100%_-_48px))] overflow-hidden transition-[max-height,padding] duration-200 sm:w-[min(1120px,calc(100%_-_32px))] md:hidden",
          isMenuOpen ? "max-h-72 pb-4" : "max-h-0 pb-0"
        )}
        id="mobile-navigation"
        aria-label="Navigation principale mobile"
      >
        <div className="grid gap-1 py-2">
          <NavigationLinks pathname={pathname} variant="mobile" />
        </div>
      </nav>
    </header>
  );
}
