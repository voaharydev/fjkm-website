import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Mail } from "lucide-react";
import { FadeReveal } from "@/components/fade-reveal";
import {
  BodyCopy,
  Eyebrow,
  HomeSection,
  PageShell,
  PageTitle,
  SectionHeading,
  SectionKicker,
  SubsectionTitle,
} from "@/components/page-primitives";
import { ssaPage } from "../../../content/sampana-sekoly-alahady";

export const metadata: Metadata = {
  title: "Sekoly Alahady (SSA) | FJKM Quebec",
  description:
    "Sekoly Alahady — sampana fanabeazana kristiana ao amin'ny FJKM Québec nanomboka tamin'ny 2012.",
};

export default function SekolyAlahadyPage() {
  return (
    <PageShell>
      <HomeSection tone="soft" withDarkTexture={false} className="border-b border-border">
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-8 py-10 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:py-16"
          delay={0}
        >
          <FadeReveal className="order-2 grid gap-6 lg:order-1" delay={80}>
            <div className="grid gap-4">
              <Eyebrow className="text-muted">{ssaPage.code}</Eyebrow>
              <PageTitle className="text-foreground">{ssaPage.title}</PageTitle>
            </div>

            <blockquote>
              <BodyCopy className="italic text-muted">
                &laquo; {ssaPage.verse.text.mg} &raquo;{" "}
                <cite className="not-italic font-semibold text-foreground">
                  {ssaPage.verse.reference.mg}
                </cite>
              </BodyCopy>
            </blockquote>

            <div className="flex flex-wrap gap-3">
              <Link
                href="#contact"
                className="subtle-shadow inline-flex h-12 items-center gap-3 bg-[var(--foreground)] px-5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--background)] transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_86%,var(--background))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
              >
                <Mail className="size-4" aria-hidden="true" />
                Fifandraisana
              </Link>
              <Link
                href="/calendrier"
                className="subtle-shadow inline-flex h-12 items-center gap-3 bg-[color-mix(in_srgb,var(--foreground)_8%,transparent)] px-5 text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_12%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
              >
                <CalendarDays className="size-4" aria-hidden="true" />
                Alimanaka
              </Link>
            </div>
          </FadeReveal>

          <FadeReveal
            className="soft-shadow order-1 relative aspect-square w-full overflow-hidden border border-border bg-[var(--background)] [border-radius:24px] lg:order-2"
            delay={160}
          >
            <Image
              src="/images/ssa.png"
              alt="Sampana Sekoly Alahady"
              fill
              sizes="(min-width: 1024px) 360px, calc(100vw - 48px)"
              className="object-contain p-7"
              priority
            />
          </FadeReveal>
        </FadeReveal>
      </HomeSection>

      <HomeSection tone="soft" withDarkTexture={false}>
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-6 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14"
          delay={240}
        >
          <SectionHeading>
            <SectionKicker>{ssaPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">{ssaPage.about.title.mg}</SubsectionTitle>
          </SectionHeading>
          <BodyCopy className="text-foreground" lang="mg">
            {ssaPage.about.mg}
          </BodyCopy>
        </FadeReveal>
      </HomeSection>

      <HomeSection tone="soft" withDarkTexture={false}>
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-6 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14"
          delay={320}
        >
          <SectionHeading>
            <SectionKicker>{ssaPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">
              {ssaPage.mission.title.mg}
            </SubsectionTitle>
          </SectionHeading>
          <BodyCopy className="text-foreground" lang="mg">
            {ssaPage.mission.mg}
          </BodyCopy>
        </FadeReveal>
      </HomeSection>

      <HomeSection tone="soft" withDarkTexture={false}>
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14"
          delay={400}
        >
          <SectionHeading>
            <SectionKicker>{ssaPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">
              {ssaPage.teaching.title.mg}
            </SubsectionTitle>
          </SectionHeading>
          <ol className="grid gap-3">
            {ssaPage.teaching.items.map((item, index) => (
              <li
                className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 text-base leading-[1.75] text-foreground max-[700px]:text-[0.9375rem] max-[700px]:leading-[1.65]"
                key={item.mg}
                lang="mg"
              >
                <span className="pt-0.5 text-sm font-bold text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.mg}</span>
              </li>
            ))}
          </ol>
        </FadeReveal>
      </HomeSection>

      <HomeSection tone="soft" withDarkTexture={false}>
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14"
          delay={480}
        >
          <SectionHeading>
            <SectionKicker>{ssaPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">
              {ssaPage.members.title.mg}
            </SubsectionTitle>
          </SectionHeading>
          <dl className="subtle-shadow grid border-l border-t border-border bg-[var(--background)] sm:grid-cols-2">
            {ssaPage.members.stats.map((stat) => (
              <div
                className="flex items-baseline justify-between gap-4 border-b border-r border-border p-4"
                key={stat.labelMg}
              >
                <dt className="text-sm font-semibold text-muted">{stat.labelMg}</dt>
                <dd className="text-2xl font-bold leading-none text-foreground">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </FadeReveal>
      </HomeSection>

      <HomeSection tone="soft" withDarkTexture={false}>
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14"
          delay={560}
        >
          <SectionHeading>
            <SectionKicker>{ssaPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">
              {ssaPage.members.classesTitle.mg}
            </SubsectionTitle>
          </SectionHeading>
          <ul className="subtle-shadow grid border-l border-t border-border bg-[var(--background)] sm:grid-cols-2">
            {ssaPage.members.classLevels.map((level) => (
              <li
                className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 border-b border-r border-border p-4"
                key={level.code}
              >
                <span className="text-sm font-bold text-muted">{level.code}</span>
                <span className="text-sm font-semibold text-foreground">{level.ageMg}</span>
              </li>
            ))}
          </ul>
        </FadeReveal>
      </HomeSection>

      <HomeSection tone="soft" withDarkTexture={false} id="contact">
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14"
          delay={640}
        >
          <SectionHeading>
            <SectionKicker>{ssaPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">
              {ssaPage.contact.title.mg}
            </SubsectionTitle>
          </SectionHeading>
          <a
            href={`mailto:${ssaPage.contact.email}`}
            className="inline-flex w-fit items-center gap-3 text-base font-bold text-foreground underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
          >
            <Mail className="size-4" aria-hidden="true" />
            {ssaPage.contact.email}
          </a>
          <BodyCopy className="text-muted" lang="mg">
            {ssaPage.contact.interac.mg}
          </BodyCopy>
        </FadeReveal>
      </HomeSection>
    </PageShell>
  );
}
