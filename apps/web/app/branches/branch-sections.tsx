import { FadeReveal } from "@/components/fade-reveal";
import { HomeSection, SectionTitle } from "@/components/page-primitives";
import { cn } from "@/lib/utils";
import { BranchCard, type BranchItem } from "./branch-card";

type BranchSection = {
  title: string;
  items: BranchItem[];
};

const branches: BranchSection[] = [
  {
    title: "Sampana",
    items: [
      {
        code: "SSA",
        name: "Sampana Sekoly Alahady",
        shortName: "SSA",
        href: "/branches/ssa",
        image: "/images/ssa.png",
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
    title: "Sampan'asa",
    items: [
      {
        code: "AFF",
        name: "Asa Fitoriana ny Filazantsara",
        shortName: "AFF",
        href: "/branches/aff",
        image: "/images/aff.png",
        imageAlt: "Sampan'asa AFF — Asa Fitoriana ny Filazantsara",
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

export function BranchSections() {
  return (
    <>
      {branches.map((branch, sectionIndex) => (
        <HomeSection
          tone={sectionIndex % 2 === 0 ? "tint" : "soft"}
          className="flex items-center"
          id={branch.title === "Sampana" ? "sampana" : undefined}
          key={branch.title}
        >
          <FadeReveal
            className="mx-auto grid w-full max-w-[1120px] gap-6 px-4 py-12 sm:px-6 sm:py-16 md:gap-8 md:py-20 lg:py-24"
            delay={120 + sectionIndex * 120}
          >
            <FadeReveal
              className="flex flex-col gap-[clamp(0.625rem,1.5vw,1rem)] max-[700px]:gap-2.5"
              delay={180 + sectionIndex * 120}
            >
              <SectionTitle className="break-words text-foreground">{branch.title}</SectionTitle>
            </FadeReveal>

            <div
              className={cn(
                "grid border-l border-border sm:grid-cols-2",
                branch.items.length > 1 && "border-t"
              )}
            >
              {branch.items.map((item, itemIndex) => (
                <FadeReveal
                  className={branch.items.length === 1 ? "border-t border-border" : undefined}
                  delay={240 + sectionIndex * 120 + itemIndex * 45}
                  key={`${branch.title}-${item.code}`}
                >
                  <BranchCard {...item} />
                </FadeReveal>
              ))}
            </div>
          </FadeReveal>
        </HomeSection>
      ))}
    </>
  );
}
