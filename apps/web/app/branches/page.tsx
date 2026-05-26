import type { Metadata } from "next";
import { FadeReveal } from "@/components/fade-reveal";
import { BranchSections } from "./branch-sections";

export const metadata: Metadata = {
  title: "Sampana sy vondrona | FJKM Quebec",
  description:
    "Ireo sampana, fikambanana ary voamiera mandrafitra ny asa fanompoana ato amin'ny FJKM Quebec.",
};

export default function Branches() {
  return (
    <main className="homepage themed-page min-h-[calc(100svh-var(--site-header-height))] bg-[var(--background)]">
      <section className="home-section flex items-center bg-[var(--background)] md:min-h-[calc(70svh-var(--site-header-height))]">
        <FadeReveal
          className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:py-24"
          delay={0}
        >
          <div className="flex flex-col gap-4">
            <p className="page-eyebrow text-muted">Fiangonana</p>
            <h1 className="branches-page-title page-title max-w-[780px] break-words text-foreground [overflow-wrap:anywhere]">
              Sampana sy vondrona
            </h1>
            <p className="body-copy-lg max-w-[34ch] break-words text-muted sm:max-w-[640px]">
              Ireo sampana, fikambanana ary voamiera mandrafitra ny asa fanompoana ato amin&apos;ny
              FJKM Quebec.
            </p>
          </div>
        </FadeReveal>
      </section>

      <BranchSections />
    </main>
  );
}
