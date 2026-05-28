"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationLinks = [
  { href: "/", label: "Tongasoa" },
  { href: "/historique", label: "Tantara" },
  { href: "/branches", label: "Sampana" },
  { href: "/calendrier", label: "Alimanaka" },
];

const footerLinks = [
  { href: "https://www.facebook.com/", label: "Facebook" },
  { href: "https://www.youtube.com/", label: "YouTube" },
  { href: "https://zoom.us/", label: "Zoom" },
];

export function SiteFooter() {
  const pathname = usePathname();

  return (
    <footer className="border-t border-[color-mix(in_srgb,var(--border)_70%,transparent)] bg-[color-mix(in_srgb,var(--background)_94%,var(--surface))]">
      <div className="mx-auto w-[calc(100%_-_32px)] py-10 text-sm md:w-[min(1120px,calc(100%_-_48px))] lg:w-[min(1120px,calc(100%_-_32px))]">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(140px,auto)_minmax(180px,auto)] md:items-start">
          <div className="max-w-md">
            <Link className="inline-flex items-center gap-3" href="/">
              <Image
                src="/images/fjkm-icon.png"
                alt="FJKM Quebec"
                width={48}
                height={48}
                className="size-10 shrink-0 object-contain sm:size-12"
              />
              <span className="text-lg font-bold leading-none text-foreground">FJKM Quebec</span>
            </Link>
            <p className="mt-4 leading-7 text-muted">
              Fiangonana FJKM eto Quebec, toerana iombonana ho an&apos;ny finoana, fanompoana ary
              fiarahamonina.
            </p>
          </div>

          <nav aria-label="Navigation pied de page">
            <p className="font-semibold text-foreground">Navigation</p>
            <div className="mt-3 grid gap-2.5 text-muted">
              {navigationLinks.map((link) => {
                const isActive =
                  link.href === "/" ? pathname === link.href : pathname.startsWith(link.href);

                return (
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className={`w-fit font-medium transition-colors ${
                      isActive ? "text-primary" : "hover:text-primary"
                    }`}
                    href={link.href}
                    key={link.href}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="grid gap-6">
            <address className="not-italic">
              <p className="font-semibold text-foreground">Contact</p>
              <div className="mt-3 grid gap-2.5 text-muted">
                <a href="mailto:contact@fjkmquebec.ca" className="break-words hover:text-primary">
                  contact@fjkmquebec.ca
                </a>
                <a href="tel:+15818888888" className="w-fit hover:text-primary">
                  +1 (581) 888-8888
                </a>
              </div>
            </address>

            <nav aria-label="Reseaux sociaux">
              <p className="font-semibold text-foreground">Suivre</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-muted">
                {footerLinks.map((link) => (
                  <a
                    className="hover:text-primary"
                    href={link.href}
                    key={link.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[color-mix(in_srgb,var(--border)_70%,transparent)] pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>2026 &copy; FJKM Quebec. Tous droits reserves.</p>
          <p>Quebec, Canada</p>
        </div>
      </div>
    </footer>
  );
}
