import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { FadeReveal } from "@/components/fade-reveal";

const image = "/images/background.jpg";

export function AccueilPresentation() {
  return (
    <section
      className="relative isolate flex min-h-[calc(100svh-var(--site-header-height))] overflow-hidden bg-cover bg-center text-white"
      aria-label="Tongasoa"
      style={{
        backgroundImage: `url(${image})`,
        backgroundRepeat: "no-repeat",
      }}
    >
      <span
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.34)_0%,rgba(0,0,0,0.16)_48%,rgba(0,0,0,0.02)_100%)]"
        aria-hidden="true"
      />
      <span
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/35 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--site-header-height))] w-[min(1120px,calc(100%_-_32px))] flex-col justify-end py-12 max-[700px]:py-8">
        <FadeReveal className="flex max-w-[780px] flex-col gap-6" delay={0}>
          <p className="flex flex-wrap items-center gap-3 text-sm font-bold uppercase tracking-[0.08em] text-white/80">
            <span>FJKM Kebeka</span>
            <span className="h-px w-10 bg-white/40" aria-hidden="true" />
            <span>Kanada</span>
          </p>

          <div className="flex flex-col gap-4">
            <h1 className="hero-title text-white">Fiangonana FJKM Kebeka</h1>
            <p className="body-copy-lg max-w-[640px] text-white/88">
              Tongasoa eto amin&apos;ny tranokalan&apos;ny Fiangonana FJKM Kebeka - Kanada. Toerana
              iombonana amin&apos;ny vavaka, fampianarana ary asa fanompoana.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/calendrier"
              className="animated-border-button inline-flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-bold text-slate-950"
            >
              <CalendarDays className="size-4" aria-hidden="true" />
              Hijery alimanaka
            </Link>
            <Link
              href="/branches"
              className="animated-border-button inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-3 text-sm font-bold text-white backdrop-blur transition-colors hover:bg-white/18"
            >
              Sampana
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
