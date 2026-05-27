import type { Metadata } from "next";
import { FadeReveal } from "@fjkm-quebec/ui/fade-reveal";
import {
  BodyCopy,
  HomeSection,
  PageShell,
  SectionHeading,
  SectionKicker,
  SectionTitle,
} from "@fjkm-quebec/ui/page-primitives";
import { historiqueIntro, historiqueYears } from "../../content/historique";
import { HistoriquePdfCallout } from "./historique-pdf-callout";
import { HistoriqueTimeline } from "./historique-timeline";

export const metadata: Metadata = {
  title: "Tantara | FJKM Quebec",
  description: "Tantaran'ny FJKM Québec — vanin'andro manomboka tamin'ny 2007 ka hatramin'ny 2013.",
};

export default function Historique() {
  return (
    <PageShell>
      <article lang="mg">
        <HomeSection tone="soft" className="flex items-center">
          <FadeReveal
            className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-4 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:gap-5 sm:py-16 md:py-20 lg:py-24"
            delay={0}
          >
            <HistoriquePdfCallout />
          </FadeReveal>
        </HomeSection>

        <HomeSection tone="tint">
          <FadeReveal
            className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-8 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:gap-10 md:py-20 lg:py-24"
            delay={120}
          >
            <FadeReveal className="flex max-w-[780px] flex-col gap-4" delay={180}>
              <SectionHeading>
                <SectionKicker>Famintinana</SectionKicker>
                <SectionTitle className="text-foreground">
                  Vanin&apos;andro lehibe teo amin&apos;ny fiangonana.
                </SectionTitle>
              </SectionHeading>
              <BodyCopy className="max-w-[820px] hyphens-auto break-words text-justify text-foreground [overflow-wrap:anywhere]">
                {historiqueIntro}
              </BodyCopy>
            </FadeReveal>

            <FadeReveal delay={260}>
              <HistoriqueTimeline years={historiqueYears} />
            </FadeReveal>
          </FadeReveal>
        </HomeSection>
      </article>
    </PageShell>
  );
}
