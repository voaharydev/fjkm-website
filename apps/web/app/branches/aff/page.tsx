import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Mail } from "lucide-react";
import { affPage } from "../../../content/sampana-aff";

export const metadata: Metadata = {
  title: "Sampanasa AFF | FJKM Quebec",
  description:
    "Sampanasa AFF (Asa Fitoriana ny Filazantsara) ao amin'ny FJKM Quebec, niorina tamin'ny 2024.",
};

export default function AffPage() {
  return (
    <main className="homepage themed-page min-h-[calc(100svh-var(--site-header-height))] bg-[var(--background)]">
      <section className="home-section border-b border-border bg-[var(--background)]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-8 py-10 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:py-16">
          <header className="order-2 grid gap-6 lg:order-1">
            <div className="grid gap-4">
              <p className="page-eyebrow text-muted">{affPage.code}</p>
              <h1 className="page-title text-foreground">{affPage.title}</h1>
            </div>

            <blockquote>
              <p className="body-copy italic text-muted">
                &laquo; {affPage.verse.text.mg} &raquo;{" "}
                <cite className="not-italic font-semibold text-foreground">
                  {affPage.verse.reference.mg}
                </cite>
              </p>
            </blockquote>

            <div className="flex flex-wrap gap-3">
              <Link
                href="#contact"
                className="inline-flex h-12 items-center gap-3 bg-[var(--foreground)] px-5 text-xs font-black uppercase tracking-[0.16em] text-[var(--background)] transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_86%,var(--background))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
              >
                <Mail className="size-4" aria-hidden="true" />
                Fifandraisana
              </Link>
              <Link
                href="/calendrier"
                className="inline-flex h-12 items-center gap-3 bg-[color-mix(in_srgb,var(--foreground)_8%,transparent)] px-5 text-xs font-black uppercase tracking-[0.16em] text-foreground transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_12%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
              >
                <CalendarDays className="size-4" aria-hidden="true" />
                Alimanaka
              </Link>
            </div>
          </header>

          <div className="home-portrait order-1 relative aspect-square w-full overflow-hidden border border-border bg-[var(--background)] lg:order-2">
            <Image
              src="/images/aff.png"
              alt="Asa sy Fitoriana ny Filazantsara (AFF)"
              fill
              sizes="(min-width: 1024px) 360px, calc(100vw - 48px)"
              className="object-contain p-7"
              priority
            />
          </div>
        </div>
      </section>

      <section className="home-section bg-[var(--background)]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-3 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14">
          <h2 className="subsection-title text-foreground">{affPage.about.title.mg}</h2>
          <p className="body-copy text-foreground" lang="mg">
            {affPage.about.mg}
          </p>
        </div>
      </section>

      <section className="home-section bg-[var(--background)]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14">
          <h2 className="subsection-title text-foreground">{affPage.program.title.mg}</h2>
          <ol className="grid gap-3">
            {affPage.program.items.map((item, index) => (
              <li
                className="body-copy grid grid-cols-[28px_minmax(0,1fr)] gap-3 text-foreground"
                key={item}
                lang="mg"
              >
                <span className="pt-0.5 text-sm font-extrabold text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-section bg-[var(--background)]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-3 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14">
          <h2 className="subsection-title text-foreground">{affPage.members.title.mg}</h2>
          <p className="body-copy text-foreground" lang="mg">
            {affPage.members.mg}
          </p>
        </div>
      </section>

      <section className="home-section bg-[var(--background)]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-3 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14">
          <h2 className="subsection-title text-foreground">{affPage.mission.title.mg}</h2>
          <p className="body-copy text-foreground" lang="mg">
            {affPage.mission.mg}
          </p>
        </div>
      </section>

      <section className="home-section bg-[var(--background)]" id="contact">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14">
          <h2 className="subsection-title text-foreground">{affPage.contact.title.mg}</h2>
          <a
            href={`mailto:${affPage.contact.email}`}
            className="inline-flex w-fit items-center gap-3 text-base font-bold text-foreground underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
          >
            <Mail className="size-4" aria-hidden="true" />
            {affPage.contact.email}
          </a>
          <p className="body-copy text-muted" lang="mg">
            {affPage.contact.interac.mg}
          </p>
        </div>
      </section>
    </main>
  );
}
