import type { Metadata } from "next";
import {
  historiqueHero,
  historiqueIntro,
  historiqueYears,
} from "../../content/historique";
import { HistoriquePdfCallout } from "./historique-pdf-callout";
import { HistoriqueTimeline } from "./historique-timeline";
import { HistoriqueToc } from "./historique-toc";

export const metadata: Metadata = {
  title: "Tantara | FJKM Quebec",
  description:
    "Tantaran'ny FJKM Québec — vanin'andro manomboka tamin'ny 2007 ka hatramin'ny ankehitriny.",
};

const proseBody =
  "hyphens-auto break-words text-justify [overflow-wrap:anywhere] text-base leading-7 max-[700px]:text-[15px] max-[700px]:leading-[1.65]";

export default function Historique() {
  return (
    <main className="mx-auto min-h-[calc(100svh-80px)] w-[min(1120px,calc(100%_-_32px))] py-12 max-[700px]:py-8">
      <header className="mb-8 max-w-3xl max-[700px]:mb-6 max-[700px]:max-w-none">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          {historiqueHero.eyebrow}
        </p>
        <h1 className="max-w-[680px] text-[clamp(36px,5vw,64px)] font-extrabold leading-tight text-[var(--foreground)] max-[700px]:text-[clamp(28px,8vw,36px)]">
          Tantara
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[var(--muted)] max-[700px]:text-[15px]">
          {historiqueHero.subtitle}
        </p>
      </header>

      <article
        lang="mg"
        className="max-w-3xl pb-16 max-[700px]:max-w-none max-[700px]:pb-10"
      >
        <p className={`${proseBody} mb-6 text-[var(--foreground)] max-[700px]:mb-5`}>
          {historiqueIntro}
        </p>

        <HistoriqueToc />

        <HistoriquePdfCallout />

        <HistoriqueTimeline years={historiqueYears} />
      </article>
    </main>
  );
}
