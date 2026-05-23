import type { Metadata } from "next";
import { BranchCard, type BranchItem } from "./branch-card";

export const metadata: Metadata = {
  title: "Sampana sy vondrona | FJKM Quebec",
  description:
    "Ireo sampana, fikambanana ary voamiera mandrafitra ny asa fanompoana ato amin'ny FJKM Quebec.",
};

const sections: { title: string; items: BranchItem[] }[] = [
  {
    title: "Sampana",
    items: [
      {
        code: "SSA",
        name: "Sampana Sekoly Alahady",
        shortName: "SSA",
        href: "/branches/ssa",
        image: "/images/ssa.jpg",
        imageAlt: "Sampana Sekoly Alahady (SSA)",
      },
      {
        code: "SAF",
        name: "Sampana Fifohazana",
        shortName: "SAFIF",
        image: "/images/safif.png",
        imageAlt: "Sampana Fifohazana (SAFIF)",
      },
      {
        code: "SAM",
        name: "Sampana Mpanazava sy Tily",
        shortName: "SAMPATI",
        image: "/images/sampati.png",
        imageAlt: "Sampana Mpanazava sy Tily (SAMPATI)",
      },
      {
        code: "DOR",
        name: "Sampana Dorkasy",
        shortName: "DORKASY",
        image: "/images/dorkasy.jpg",
        imageAlt: "Sampana Dorkasy (DORKASY)",
      },
      {
        code: "SLK",
        name: "Sampana Lehilahy Kristiana",
        shortName: "SLK",
        image: "/images/slk.jpg",
        imageAlt: "Sampana Lehilahy Kristiana (SLK)",
      },
      {
        code: "STK",
        name: "Sampana Tanora Kristiana",
        shortName: "STK",
        image: "/images/stk.jpg",
        imageAlt: "Sampana Tanora Kristiana (STK)",
      },
    ],
  },
  {
    title: "Fikambanana",
    items: [
      {
        code: "FLD",
        name: "Fikambanan'ny Loholona sy Diakona",
        shortName: "FLD",
      },
      {
        code: "AFF",
        name: "Asa sy Fitoriana ny Filazantsara",
        shortName: "AFF",
        image: "/images/aff.png",
        imageAlt: "Asa sy Fitoriana ny Filazantsara (AFF)",
      },
      {
        code: "FIM",
        name: "Fikambanan'ny Mpitendry Zavamaneno",
        shortName: "FIMPIZ",
      },
      {
        code: "MIA",
        name: "Antoko Mpihira Miako Fiderana",
        shortName: "Miako Fiderana",
      },
    ],
  },
  {
    title: "Voamiera",
    items: [
      {
        code: "HAZ",
        name: "Voamieran'ny Hazakazaka Masina",
        shortName: "Hazakazaka Masina",
      },
      {
        code: "FAN",
        name: "Voamieran'ny Fananana",
        shortName: "Fananana",
      },
      {
        code: "VOL",
        name: "Voamieran'ny Vola",
        shortName: "Vola",
      },
      {
        code: "SOS",
        name: "Voamieran'ny Sosialy",
        shortName: "Sosialy",
      },
      {
        code: "TET",
        name: "Voamieran'ny Tetikasa",
        shortName: "Tetikasa",
      },
      {
        code: "SER",
        name: "Voamieran'ny Serasera sy Teknika",
        shortName: "Serasera",
      },
    ],
  },
];

export default function Branches() {
  return (
    <main className="mx-auto min-h-[calc(100svh-80px)] w-[min(1120px,calc(100%_-_32px))] py-12 max-[700px]:py-8">
      <section className="flex flex-col gap-4 py-12 max-[700px]:py-8">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          Fiangonana
        </p>
        <h1 className="max-w-[680px] text-[clamp(36px,5vw,64px)] font-extrabold leading-none text-[var(--foreground)]">
          Sampana sy vondrona
        </h1>
        <p className="max-w-2xl text-base leading-7 text-[var(--muted)]">
          Ireo sampana, fikambanana ary voamiera mandrafitra ny asa fanompoana ato amin&apos;ny FJKM
          Quebec.
        </p>
      </section>

      <div className="grid gap-10 pb-16">
        {sections.map((section) => (
          <section className="grid gap-4" key={section.title}>
            <div className="flex items-end justify-between gap-4 border-b border-[var(--border)] pb-3">
              <h2 className="text-2xl font-extrabold text-[var(--foreground)]">{section.title}</h2>
              <p className="text-sm font-semibold text-[var(--muted)]">
                {section.items.length} vondrona
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {section.items.map((item) => (
                <BranchCard key={`${section.title}-${item.code}`} {...item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
