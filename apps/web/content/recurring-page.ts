import type { RecurringEventCategory } from "@/lib/calendar/types";

export const recurringPageHero = {
  eyebrow: "Alimanaka",
  title: "Fandaharam-potoana miverimberina",
  intro:
    "Ireto ny fandaharan'ny asa miverimberina ato amin'ny FJKM Québec — mba hahafantatra tsara ny fotoana hivoriana sy hivavahana.",
};

export type RecurringCategoryMeta = {
  category: RecurringEventCategory | "other";
  title: string;
  description: string;
};

export const recurringCategoryMeta: RecurringCategoryMeta[] = [
  {
    category: "fitandremana",
    title: "Fandaharan'ny fitandremana",
    description:
      "Ny alahady tsirairay amin'ny volana dia manana tanjona sy fandaharam-potoana manokana — araho eto ny dian'ny fiangonana isam-bolana.",
  },
  {
    category: "sampana",
    title: "Fandaharam-potoana sampana",
    description:
      "Ny sampana dia mivory matetika mba hanao asa, hivavaka ary hifampahery — araho eto ny fotoana mahazatra isaky ny sampana.",
  },
  {
    category: "voamiera",
    title: "Voamiera",
    description:
      "Ny voamiera dia miasa mafy ho an'ny fandrosoan'ny fiangonana — araho eto ny fivoriana miverimberina.",
  },
  {
    category: "other",
    title: "Fandaharam-potoana hafa",
    description: "Fandaharam-potoana miverimberina hafa tsy voarakitra amin'ny sokajy ambony.",
  },
];

export const recurringPageStates = {
  emptyTitle: "Tsy misy fandaharam-potoana miverimberina",
  emptyBody:
    "Mbola tsy voalaza ny fandaharan'ny asa miverimberina. Andraso kely na mifandraisa amin'ny birao.",
  error:
    "Tsy afaka mampiditra ny fandaharan'ny asa miverimberina amin'izao. Andramo indray afaka kelikely.",
  unconfigured: "Tsy mbola voarindra ny fandaharan'ny asa miverimberina.",
};

export const fitandremanaWorshipTime = "09:30";

export const fitandremanaTableNote =
  "Raha misy alahady 5 anatin'ny volana: ny fandaharam-potoana amin'ny alahady fahatelo mihemotra amin'ny faha-4, ary ny amin'ny faha-4 mihemotra amin'ny faha-5. Ny alahady fahadimy dia aseho fotsiny rehefa misy dimy alahady ao anaty volana.";
