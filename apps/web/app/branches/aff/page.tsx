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
import { affPage } from "../../../content/sampana-aff";

export const metadata: Metadata = {
  title: "Asa Fitoriana ny Filazantsara (AFF) | FJKM Quebec",
  description:
    "Sampan'asa AFF — Asa Fitoriana ny Filazantsara ao amin'ny FJKM Quebec, niorina tamin'ny 2024.",
};

export default function AffPage() {
  return (
    <PageShell>
      <HomeSection tone="soft" withDarkTexture={false} className="border-b border-border">
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-8 py-10 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center lg:py-16"
          delay={0}
        >
          <FadeReveal className="order-2 grid gap-6 lg:order-1" delay={80}>
            <div className="grid gap-4">
              <Eyebrow className="text-muted">{affPage.eyebrow}</Eyebrow>
              <PageTitle className="text-foreground">{affPage.title}</PageTitle>
              <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-muted">
                {affPage.code}
              </p>
            </div>

            <blockquote>
              <BodyCopy className="italic text-muted">
                &laquo; {affPage.verse.text.mg} &raquo;{" "}
                <cite className="not-italic font-semibold text-foreground">
                  {affPage.verse.reference.mg}
                </cite>
              </BodyCopy>
            </blockquote>

            <div className="flex flex-wrap gap-3">
              <Link
                href="#contact"
                className="subtle-shadow inline-flex h-12 items-center gap-3 bg-[var(--foreground)] px-5 text-xs font-black uppercase tracking-[0.16em] text-[var(--background)] transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_86%,var(--background))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
              >
                <Mail className="size-4" aria-hidden="true" />
                Fifandraisana
              </Link>
              <Link
                href="/calendrier"
                className="subtle-shadow inline-flex h-12 items-center gap-3 bg-[color-mix(in_srgb,var(--foreground)_8%,transparent)] px-5 text-xs font-black uppercase tracking-[0.16em] text-foreground transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_12%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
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
              src="/images/aff.png"
              alt="Sampan'asa AFF — Asa Fitoriana ny Filazantsara"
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
            <SectionKicker>{affPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">{affPage.about.title.mg}</SubsectionTitle>
          </SectionHeading>
          <BodyCopy className="text-foreground" lang="mg">
            {affPage.about.mg}
          </BodyCopy>
        </FadeReveal>
      </HomeSection>

      <HomeSection tone="soft" withDarkTexture={false}>
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14"
          delay={320}
        >
          <SectionHeading>
            <SectionKicker>{affPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">
              {affPage.program.title.mg}
            </SubsectionTitle>
          </SectionHeading>
          <ol className="grid gap-3">
            {affPage.program.items.map((item, index) => (
              <li
                className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 text-base leading-[1.75] text-foreground max-[700px]:text-[0.9375rem] max-[700px]:leading-[1.65]"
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
        </FadeReveal>
      </HomeSection>

      <HomeSection tone="soft" withDarkTexture={false}>
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-6 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14"
          delay={400}
        >
          <SectionHeading>
            <SectionKicker>{affPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">
              {affPage.members.title.mg}
            </SubsectionTitle>
          </SectionHeading>
          <BodyCopy className="text-foreground" lang="mg">
            {affPage.members.mg}
          </BodyCopy>
        </FadeReveal>
      </HomeSection>

      <HomeSection tone="soft" withDarkTexture={false}>
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-6 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14"
          delay={480}
        >
          <SectionHeading>
            <SectionKicker>{affPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">
              {affPage.mission.title.mg}
            </SubsectionTitle>
          </SectionHeading>
          <BodyCopy className="text-foreground" lang="mg">
            {affPage.mission.mg}
          </BodyCopy>
        </FadeReveal>
      </HomeSection>

      <HomeSection tone="soft" withDarkTexture={false} id="contact">
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-4 py-9 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-11 lg:py-14"
          delay={560}
        >
          <SectionHeading>
            <SectionKicker>{affPage.code}</SectionKicker>
            <SubsectionTitle className="text-foreground">
              {affPage.contact.title.mg}
            </SubsectionTitle>
          </SectionHeading>
          <a
            href={`mailto:${affPage.contact.email}`}
            className="inline-flex w-fit items-center gap-3 text-base font-bold text-foreground underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
          >
            <Mail className="size-4" aria-hidden="true" />
            {affPage.contact.email}
          </a>
          <BodyCopy className="text-muted" lang="mg">
            {affPage.contact.interac.mg}
          </BodyCopy>
        </FadeReveal>
      </HomeSection>
    </PageShell>
  );
}
