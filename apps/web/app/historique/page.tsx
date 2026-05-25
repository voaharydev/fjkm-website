import type { Metadata } from "next";
import { historiqueIntro, historiqueYears } from "../../content/historique";
import { HistoriquePdfCallout } from "./historique-pdf-callout";
import { HistoriqueTimeline } from "./historique-timeline";

export const metadata: Metadata = {
  title: "Tantara | FJKM Quebec",
  description: "Tantaran'ny FJKM Québec — vanin'andro manomboka tamin'ny 2007 ka hatramin'ny 2013.",
};

const proseBody = "body-copy hyphens-auto break-words text-justify [overflow-wrap:anywhere]";

export default function Historique() {
  return (
    <main className="historique-page themed-page min-h-[calc(100svh-var(--site-header-height))]">
      <article lang="mg">
        <section className="flex items-center">
          <div className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-4 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:gap-5 sm:py-16 md:py-20 lg:py-24">
            <HistoriquePdfCallout />
          </div>
        </section>

        <section>
          <div className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-8 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:gap-10 md:py-20 lg:py-24">
            <div className="flex max-w-[780px] flex-col gap-4">
              <p className="page-eyebrow text-primary">Famintinana</p>
              <h2 className="section-title text-foreground">
                Vanin&apos;andro lehibe teo amin&apos;ny fiangonana.
              </h2>
              <p className={`${proseBody} max-w-[820px] text-foreground`}>{historiqueIntro}</p>
            </div>

            <HistoriqueTimeline years={historiqueYears} />
          </div>
        </section>
      </article>
    </main>
  );
}
