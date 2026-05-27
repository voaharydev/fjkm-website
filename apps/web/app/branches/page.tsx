import type { Metadata } from "next";
import { FadeReveal } from "@fjkm-quebec/ui/fade-reveal";
import {
  BodyCopy,
  Eyebrow,
  HomeSection,
  PageShell,
  PageTitle,
} from "@fjkm-quebec/ui/page-primitives";
import { BranchSections } from "./branch-sections";

export const metadata: Metadata = {
  title: "Sampana sy vondrona | FJKM Quebec",
  description:
    "Ireo sampana, fikambanana ary voamiera mandrafitra ny asa fanompoana ato amin'ny FJKM Quebec.",
};

export default function Branches() {
  return (
    <PageShell>
      <HomeSection
        tone="soft"
        className="flex items-center md:min-h-[calc(70svh-var(--site-header-height))]"
      >
        <FadeReveal
          className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:py-24"
          delay={0}
        >
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-muted">Fiangonana</Eyebrow>
            <PageTitle
              compact
              className="max-w-[780px] break-words text-foreground [overflow-wrap:anywhere]"
            >
              Sampana sy vondrona
            </PageTitle>
            <BodyCopy size="lg" className="max-w-[34ch] break-words text-muted sm:max-w-[640px]">
              Ireo sampana, fikambanana ary voamiera mandrafitra ny asa fanompoana ato amin&apos;ny
              FJKM Quebec.
            </BodyCopy>
          </div>
        </FadeReveal>
      </HomeSection>

      <BranchSections />
    </PageShell>
  );
}
