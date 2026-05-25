import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Mail } from "lucide-react";
import { ssaPage } from "../../../content/sampana-sekoly-alahady";

export const metadata: Metadata = {
  title: "Sekoly Alahady (SSA) | FJKM Quebec",
  description:
    "Sekoly Alahady — sampana fanabeazana kristiana ao amin'ny FJKM Québec nanomboka tamin'ny 2012.",
};

export default function SekolyAlahadyPage() {
  return (
    <main className="homepage themed-page min-h-[calc(100svh-var(--site-header-height))] bg-[var(--background)]">
      <section className="home-section border-b border-border bg-[var(--background)]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-8 py-10 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:py-16">
          <header className="order-2 grid gap-6 lg:order-1">
            <div className="grid gap-4">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-muted">
                {ssaPage.code}
              </p>
              <h1 className="text-[clamp(42px,8vw,76px)] font-black leading-[0.96] text-foreground">
                {ssaPage.title}
              </h1>
            </div>

            <blockquote>
              <p className="text-[15px] italic leading-7 text-muted sm:text-base sm:leading-8">
                &laquo; {ssaPage.verse.text.mg} &raquo;{" "}
                <cite className="not-italic font-semibold text-foreground">
                  {ssaPage.verse.reference.mg}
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
              src="/images/ssa.jpg"
              alt="Sampana Sekoly Alahady"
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
          <h2 className="text-[clamp(24px,5vw,34px)] font-extrabold leading-tight text-foreground">
            {ssaPage.about.title.mg}
          </h2>
          <p className="text-[15px] leading-7 text-foreground sm:text-base sm:leading-8" lang="mg">
            {ssaPage.about.mg}
          </p>
        </div>
      </section>

      <section className="home-section bg-[var(--background)]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-3 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14">
          <h2 className="text-[clamp(24px,5vw,34px)] font-extrabold leading-tight text-foreground">
            {ssaPage.mission.title.mg}
          </h2>
          <p className="text-[15px] leading-7 text-foreground sm:text-base sm:leading-8" lang="mg">
            {ssaPage.mission.mg}
          </p>
        </div>
      </section>

      <section className="home-section bg-[var(--background)]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14">
          <h2 className="text-[clamp(24px,5vw,34px)] font-extrabold leading-tight text-foreground">
            {ssaPage.teaching.title.mg}
          </h2>
          <ol className="grid gap-3">
            {ssaPage.teaching.items.map((item, index) => (
              <li
                className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 text-[15px] leading-7 text-foreground sm:text-base"
                key={item.mg}
                lang="mg"
              >
                <span className="pt-0.5 text-sm font-extrabold text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.mg}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-section bg-[var(--background)]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14">
          <h2 className="text-[clamp(24px,5vw,34px)] font-extrabold leading-tight text-foreground">
            {ssaPage.members.title.mg}
          </h2>
          <dl className="grid border-l border-t border-border sm:grid-cols-2">
            {ssaPage.members.stats.map((stat) => (
              <div
                className="flex items-baseline justify-between gap-4 border-b border-r border-border p-4"
                key={stat.labelMg}
              >
                <dt className="text-sm font-semibold text-muted">{stat.labelMg}</dt>
                <dd className="text-2xl font-extrabold leading-none text-foreground">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="home-section bg-[var(--background)]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14">
          <h2 className="text-[clamp(24px,5vw,34px)] font-extrabold leading-tight text-foreground">
            {ssaPage.members.classesTitle.mg}
          </h2>
          <ul className="grid border-l border-t border-border sm:grid-cols-2">
            {ssaPage.members.classLevels.map((level) => (
              <li
                className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 border-b border-r border-border p-4"
                key={level.code}
              >
                <span className="text-sm font-extrabold text-muted">{level.code}</span>
                <span className="text-sm font-semibold text-foreground">{level.ageMg}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-section bg-[var(--background)]" id="contact">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14">
          <h2 className="text-[clamp(24px,5vw,34px)] font-extrabold leading-tight text-foreground">
            {ssaPage.contact.title.mg}
          </h2>
          <a
            href={`mailto:${ssaPage.contact.email}`}
            className="inline-flex w-fit items-center gap-3 text-base font-bold text-foreground underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
          >
            <Mail className="size-4" aria-hidden="true" />
            {ssaPage.contact.email}
          </a>
          <p className="text-[15px] leading-7 text-muted sm:text-base" lang="mg">
            {ssaPage.contact.interac.mg}
          </p>
        </div>
      </section>
    </main>
  );
}
