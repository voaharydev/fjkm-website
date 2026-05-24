import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock, FileText, MapPin } from "lucide-react";
import { AccueilPresentation } from "@/components/accueil-presentation";
import { HomepageEventRow, type HomepageEvent } from "./homepage-event-row";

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
    <main className="min-h-[calc(100svh-var(--site-header-height))] bg-[var(--background)] pb-16 max-[700px]:pb-10">
      <AccueilPresentation />

      <section className="border-y border-border bg-[var(--surface)]">
        <div className="mx-auto flex w-[min(1120px,calc(100%_-_32px))] flex-col gap-5 py-12">
          <article className="border border-border bg-[var(--card)] p-5">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
              Lohahevitra ny volana
            </p>
            <h2 className="mt-3 max-w-[560px] text-3xl font-black leading-tight text-foreground md:text-4xl">
              Miasa ao amin&apos;ny mino ny Fanahy Masina.
            </h2>
            <p className="mt-4 max-w-[540px] text-base leading-7 text-muted">
              Hafatra ho an&apos;ny volana Mey 2026: aoka hovelomina amin&apos;ny finoana sy asa
              fanompoana ny fiainana tarihin&apos;ny Fanahy Masina.
            </p>
          </article>

          <article className="border border-border bg-[var(--card)] p-5">
            <div className="flex flex-col gap-5">
              <div className="border-b border-border pb-5">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-primary">
                  Alahady 24 may 2026
                </p>
                <p className="mt-2 text-xl font-black leading-7 text-foreground md:text-2xl">
                  Fotoam-pivavahana iombonana sy fampaherezana.
                </p>
              </div>

              <div className="grid gap-3 text-sm font-semibold leading-6 text-foreground/80">
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>10:00 AM · Ora Kebeka</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-muted">
                    Église De Saint-Etienne, 4105 Route des rivières, Lévis
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="mx-auto grid w-[min(1120px,calc(100%_-_32px))] gap-12 py-20 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
        <div className="lg:sticky lg:top-[calc(var(--site-header-height)+32px)]">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-[var(--surface)] md:max-w-[360px]">
            <Image
              src="/images/pasteur.png"
              alt="Pasteur Rakotondrabe Andrianaharijaona Ndrianja"
              fill
              sizes="(min-width: 768px) 360px, calc(100vw - 32px)"
              className="object-cover"
            />
          </div>
          <div className="mt-5 border-l border-border pl-4">
            <p className="text-base font-black text-foreground">
              RAKOTONDRABE ANDRIANAHARIJAONA Ndrianja
            </p>
            <p className="mt-1 text-sm font-medium text-muted">Ny Mpitandrina</p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
              Hafatry ny mpitandrina
            </p>
            <h2 className="text-4xl font-black leading-tight text-foreground md:text-5xl">
              Fiangonana miorina amin&apos;ny Filazantsara, manompo eto Kebeka.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-foreground">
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
          <p className="text-xl font-semibold italic leading-8 text-foreground">
            &ldquo;Miorena tsara, aza miova&rdquo; I Kor 15.58
          </p>
        </div>
      </section>

      <section className="mx-auto flex w-[min(1120px,calc(100%_-_32px))] flex-col gap-10 py-20">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-primary">
              Hetsika ho avy
            </p>
            <h2 className="text-4xl font-black leading-tight text-foreground md:text-5xl">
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

        <div className="border border-border">
          {events.map((event) => (
            <HomepageEventRow event={event} key={event.title} />
          ))}
        </div>
      </section>
    </main>
  );
}
