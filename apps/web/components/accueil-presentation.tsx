import Link from "next/link";
import { ArrowRight, CalendarDays, type LucideIcon } from "lucide-react";
import { FadeReveal } from "@fjkm-quebec/ui/fade-reveal";
import { cn } from "@fjkm-quebec/ui/utils";

const image = "/images/background.jpg";

type HeroCtaProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  iconPosition?: "start" | "end";
  variant: "primary" | "secondary";
};

function HeroCta({ href, label, icon: Icon, iconPosition = "start", variant }: HeroCtaProps) {
  return (
    <Link
      href={href}
      className={cn(
        "animated-border-button inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold max-[700px]:w-full",
        variant === "primary" && "bg-white text-[#111827]",
        variant === "secondary" &&
          "bg-[color-mix(in_srgb,white_10%,transparent)] text-white backdrop-blur transition-colors hover:bg-[color-mix(in_srgb,white_18%,transparent)] focus-visible:bg-[color-mix(in_srgb,white_18%,transparent)]"
      )}
    >
      {iconPosition === "start" && <Icon className="size-4" aria-hidden="true" />}
      {label}
      {iconPosition === "end" && <Icon className="size-4" aria-hidden="true" />}
    </Link>
  );
}

export function AccueilPresentation() {
  return (
    <section
      className="relative isolate flex min-h-[calc(100svh-var(--site-header-height))] overflow-hidden bg-cover bg-center text-white max-[700px]:bg-[position:52%_top]"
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

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--site-header-height))] w-[calc(100%_-_32px)] min-w-0 flex-col justify-end py-12 sm:w-[min(1120px,calc(100%_-_32px))] max-[700px]:justify-center max-[700px]:py-6">
        <FadeReveal
          className="flex w-full max-w-[780px] min-w-0 flex-col gap-6 max-[700px]:gap-4"
          delay={0}
        >
          <div className="flex flex-col gap-4">
            <h1 className="font-display break-words text-[clamp(2.375rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-normal text-white [overflow-wrap:anywhere] max-[700px]:text-[clamp(2rem,9vw,2.5rem)] max-[700px]:leading-none">
              Fiangonana FJKM Kebeka
            </h1>
            <p className="max-w-[640px] break-words text-[clamp(1rem,2vw,1.125rem)] leading-[1.75] text-white/88 [overflow-wrap:anywhere]">
              Tongasoa eto amin&apos;ny tranokalan&apos;ny fiangonana FJKM Quebec. Hahitanao ny
              tantaran&apos;ny fiangonana sy ny fandaharam-potoana rehetra
            </p>
          </div>

          <div className="flex flex-wrap gap-3 max-[700px]:grid max-[700px]:grid-cols-1">
            <HeroCta
              href="/calendrier"
              label="Hijery alimanaka"
              icon={CalendarDays}
              variant="primary"
            />
            <HeroCta
              href="/branches"
              label="Sampana"
              icon={ArrowRight}
              iconPosition="end"
              variant="secondary"
            />
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
