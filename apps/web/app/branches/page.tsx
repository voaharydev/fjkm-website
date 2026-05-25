import type { Metadata } from "next";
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
        <div className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-6 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:py-20 lg:py-24">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-muted">Fiangonana</p>
            <h1 className="max-w-[780px] text-[clamp(42px,8vw,76px)] font-black leading-[0.95] text-foreground">
              Sampana sy vondrona
            </h1>
            <p className="max-w-[640px] text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Ireo sampana, fikambanana ary voamiera mandrafitra ny asa fanompoana ato amin&apos;ny
              FJKM Quebec.
            </p>
          </div>
        </div>
      </section>

      <BranchSections />
    </main>
  );
}
