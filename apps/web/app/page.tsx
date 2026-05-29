import Image from "next/image";
import Link from "next/link";
import { CalendarDays, FileText } from "lucide-react";
import { AccueilPresentation } from "@/components/accueil-presentation";
import { FadeReveal } from "@/components/fade-reveal";
import {
  BodyCopy,
  HomeSection,
  PageShell,
  SectionHeading,
  SectionKicker,
  SectionTitle,
  SubsectionTitle,
} from "@/components/page-primitives";
import { HomepageEventRow, type HomepageEvent } from "./homepage-event-row";

const worshipEvent: HomepageEvent = {
  title: "Fotoam-pivavahana iombonana sy fampaherezana.",
  day: "24",
  month: "May",
  date: "Alahady 24 may 2026",
  time: "10:00 AM · Ora Kebeka",
  location: "Église De Saint-Etienne, 4105 Route des rivières, Lévis",
};

const events: HomepageEvent[] = [
  {
    title: "Androm-bavaka",
    day: "30",
    month: "Mey",
    date: "Zoma 2026",
    location: "Fiangonana FJKM Kebeka",
  },
  {
    title: "Fivoriana",
    day: "6",
    month: "Jona",
    date: "Sabotsy 2026",
    branch: "Sampana Rehetra",
    location: "Salle paroissiale",
  },
];

export default function Home() {
  return (
    <PageShell>
      <AccueilPresentation />

      <HomeSection
        tone="tint"
        className="flex items-center md:min-h-[calc(100svh-var(--site-header-height))]"
      >
        <FadeReveal
          className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-4 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:gap-5 sm:py-16 md:py-20 lg:py-24"
          delay={120}
        >
          <FadeReveal
            className="subtle-shadow bg-[var(--background)] p-5 sm:p-6 lg:p-8"
            delay={180}
          >
            <article>
              <SectionKicker>Lohahevitra ny volana</SectionKicker>
              <SubsectionTitle className="mt-2 text-foreground">
                Miasa ao amin&apos;ny mino ny Fanahy Masina.
              </SubsectionTitle>
              <BodyCopy className="mt-4 text-muted">
                Hafatra ho an&apos;ny volana Mey 2026: aoka hovelomina amin&apos;ny finoana sy asa
                fanompoana ny fiainana tarihin&apos;ny Fanahy Masina.
              </BodyCopy>
            </article>
          </FadeReveal>

          <FadeReveal delay={260}>
            <HomepageEventRow event={worshipEvent} />
          </FadeReveal>
        </FadeReveal>
      </HomeSection>

      <HomeSection
        tone="soft"
        className="flex items-center lg:min-h-[calc(100svh-var(--site-header-height))]"
      >
        <FadeReveal
          className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-8 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:gap-10 sm:py-16 md:grid-cols-[minmax(220px,0.72fr)_minmax(0,1.28fr)] md:items-center md:py-18 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:py-24"
          delay={320}
        >
          <FadeReveal
            className="w-full md:mx-0 md:max-w-none lg:sticky lg:top-[calc(var(--site-header-height)+32px)]"
            delay={380}
          >
            <div className="soft-shadow relative aspect-[4/5] w-full overflow-hidden bg-[var(--background)]">
              <Image
                src="/images/pasteur.png"
                alt="Pasteur Rakotondrabe Andrianaharijaona Ndrianja"
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 768px) 32vw, calc(100vw - 32px)"
                className="object-cover"
              />
            </div>
            <div className="mt-4 pl-3 sm:mt-5 sm:pl-4">
              <p className="text-sm font-bold leading-5 text-foreground sm:text-base">
                RAKOTONDRABE ANDRIANAHARIJAONA Ndrianja
              </p>
              <p className="mt-1 text-sm font-medium text-muted">Ny Mpitandrina</p>
            </div>
          </FadeReveal>

          <FadeReveal className="flex max-w-[700px] flex-col gap-6 md:gap-8" delay={460}>
            <SectionHeading>
              <SectionKicker>Hafatry ny mpitandrina</SectionKicker>
              <SectionTitle className="text-foreground">
                Fiangonana miorina amin&apos;ny Filazantsara, manompo eto Kebeka.
              </SectionTitle>
            </SectionHeading>

            <div className="space-y-4 text-base leading-[1.75] text-foreground max-[700px]:text-[0.9375rem] max-[700px]:leading-[1.65] lg:space-y-5">
              <p>
                &ldquo;Fiadanana anie ho anao, ary fiadanana ho amin&apos;ny ankohonanao, ary
                fiadanana ho amin&apos;izay anananao rehetra&rdquo;. (I Sam 25.6 b)
              </p>
              <p>
                Araka ny baikon&apos;i Jesoa Kristy dia ny hitory ny Filazantsara amin&apos;ny olona
                rehetra sy ny olona manontolo maneran-tany no tanjona.
              </p>
              <p>
                Natao izao tranokala izao ho fampaherezana, ho fampianarana, ary ho fanitsiana izay
                diso. Mazotoa manaraka ny tranokalantsika Tompoko.
              </p>
            </div>
            <BodyCopy size="lg" className="font-semibold italic text-foreground">
              &ldquo;Miorena tsara, aza miova&rdquo; I Kor 15.58
            </BodyCopy>
          </FadeReveal>
        </FadeReveal>
      </HomeSection>

      <HomeSection
        tone="tint"
        className="flex items-center md:min-h-[calc(100svh-var(--site-header-height))]"
      >
        <FadeReveal
          className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-8 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:gap-10 md:py-20 lg:py-24"
          delay={540}
        >
          <FadeReveal className="flex flex-col gap-5 sm:gap-6" delay={600}>
            <SectionHeading>
              <SectionKicker>Fandaharam-potoana ho avy</SectionKicker>
              <SectionTitle className="text-foreground">
                Araho ny fotoana sy ny fihaonana manaraka.
              </SectionTitle>
            </SectionHeading>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/calendrier"
                className="animated-border-button bg-[var(--foreground)] text-[var(--background)]"
              >
                <CalendarDays className="size-4" aria-hidden="true" />
                Hijery alimanaka
              </Link>
              <Link href="/historique" className="animated-border-button">
                <FileText className="size-4" aria-hidden="true" />
                Tantara
              </Link>
            </div>
          </FadeReveal>

          <div className="flex flex-col gap-4">
            {events.map((event, index) => (
              <FadeReveal
                className={index > 0 ? "-mt-px" : ""}
                delay={680 + index * 80}
                key={event.title}
              >
                <HomepageEventRow event={event} />
              </FadeReveal>
            ))}
          </div>
        </FadeReveal>
      </HomeSection>
    </PageShell>
  );
}
