import Image from "next/image";
import Link from "next/link";
import { CalendarDays, FileText } from "lucide-react";
import { AccueilPresentation } from "@/components/accueil-presentation";
import { HomepageEventRow, type HomepageEvent } from "./homepage-event-row";

const worshipEvent: HomepageEvent = {
  title: "Fotoam-pivavahana iombonana sy fampaherezana.",
  day: "24",
  month: "May",
  date: "Alahady 24 may 2026",
  branch: "FJKM Kebeka - Fototra",
  time: "10:00 AM · Ora Kebeka",
  location: "Église De Saint-Etienne, 4105 Route des rivières, Lévis",
};

const events: HomepageEvent[] = [
  {
    title: "Androm-bavaka",
    day: "30",
    month: "Mey",
    date: "Zoma 2026",
    branch: "FJKM Kebeka - Fototra",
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
    <main className="homepage themed-page min-h-[calc(100svh-var(--site-header-height))] bg-[var(--background)]">
      <AccueilPresentation />

      <section className="home-section flex items-center bg-[var(--surface)] md:min-h-[calc(100svh-var(--site-header-height))]">
        <div className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-4 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:gap-5 sm:py-16 md:py-20 lg:py-24">
          <article className="home-card bg-[var(--background)] p-5 sm:p-6 lg:p-8">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
              Lohahevitra ny volana
            </p>
            <h2 className="mt-3 max-w-[560px] text-[clamp(28px,8vw,40px)] font-black leading-tight text-foreground">
              Miasa ao amin&apos;ny mino ny Fanahy Masina.
            </h2>
            <p className="mt-4 max-w-[540px] text-[15px] leading-7 text-muted sm:text-base">
              Hafatra ho an&apos;ny volana Mey 2026: aoka hovelomina amin&apos;ny finoana sy asa
              fanompoana ny fiainana tarihin&apos;ny Fanahy Masina.
            </p>
          </article>

          <HomepageEventRow event={worshipEvent} />
        </div>
      </section>

      <section className="home-section flex items-center bg-[var(--background)] lg:min-h-[calc(100svh-var(--site-header-height))]">
        <div className="mx-auto grid w-[min(1120px,calc(100%_-_48px))] gap-8 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:gap-10 sm:py-16 md:grid-cols-[minmax(220px,0.72fr)_minmax(0,1.28fr)] md:items-center md:py-18 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:py-24">
          <div className="w-full md:mx-0 md:max-w-none lg:sticky lg:top-[calc(var(--site-header-height)+32px)]">
            <div className="home-portrait relative aspect-[4/5] w-full overflow-hidden bg-[var(--surface)]">
              <Image
                src="/images/pasteur.png"
                alt="Pasteur Rakotondrabe Andrianaharijaona Ndrianja"
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 768px) 32vw, calc(100vw - 32px)"
                className="object-cover"
              />
            </div>
            <div className="mt-4 pl-3 sm:mt-5 sm:pl-4">
              <p className="text-sm font-black leading-5 text-foreground sm:text-base">
                RAKOTONDRABE ANDRIANAHARIJAONA Ndrianja
              </p>
              <p className="mt-1 text-sm font-medium text-muted">Ny Mpitandrina</p>
            </div>
          </div>

          <div className="flex max-w-[700px] flex-col gap-6 md:gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
                Hafatry ny mpitandrina
              </p>
              <h2 className="text-[clamp(30px,7vw,48px)] font-black leading-tight text-foreground md:text-[clamp(34px,4.8vw,48px)]">
                Fiangonana miorina amin&apos;ny Filazantsara, manompo eto Kebeka.
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-7 text-foreground sm:text-base sm:leading-8 lg:space-y-5">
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
            <p className="text-lg font-semibold italic leading-7 text-foreground sm:text-xl sm:leading-8">
              &ldquo;Miorena tsara, aza miova&rdquo; I Kor 15.58
            </p>
          </div>
        </div>
      </section>

      <section className="home-section flex items-center bg-[var(--surface)] md:min-h-[calc(100svh-var(--site-header-height))]">
        <div className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-8 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:gap-10 md:py-20 lg:py-24">
          <div className="flex flex-col gap-5 sm:gap-6">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
                Hetsika ho avy
              </p>
              <h2 className="text-[clamp(32px,9vw,48px)] font-black leading-tight text-foreground">
                Araho ny fotoana sy ny fihaonana manaraka.
              </h2>
            </div>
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
          </div>

          <div className="flex flex-col gap-0.5">
            {events.map((event) => (
              <HomepageEventRow event={event} key={event.title} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
