"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/historique", label: "Historique" },
  { href: "/branches", label: "Branches" },
  { href: "/calendrier", label: "Calendrier" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 flex min-h-20 items-center justify-between gap-6 border-b border-[var(--border)] bg-[var(--background)]/95 px-5 backdrop-blur-md md:px-[max(20px,calc((100vw-1120px)/2))] max-[700px]:min-h-32 max-[700px]:flex-col max-[700px]:items-start max-[700px]:justify-center max-[700px]:px-4 max-[700px]:py-5">
      <Link className="whitespace-nowrap text-lg font-extrabold" href="/">
        FJKM Quebec
      </Link>
      <div className="flex items-center justify-end gap-3.5 max-[700px]:flex-col max-[700px]:items-start">
        <nav
          className="flex flex-wrap items-center justify-end gap-2 max-[700px]:justify-start"
          aria-label="Navigation principale"
        >
          {navigation.map((item) => {
            const isActive =
              item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3.5 py-2.5 text-[15px] font-semibold ${
                  isActive
                    ? "bg-[var(--foreground)] text-[var(--background)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                } max-[700px]:px-2.5 max-[700px]:py-2`}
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
    </header>
  );
}
