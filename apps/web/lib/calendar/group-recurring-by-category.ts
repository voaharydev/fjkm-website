import type { RecurringEventCategory, RecurringEventRule } from "./types";

export type RecurringCategorySection = {
  category: RecurringEventCategory | "other";
  title: string;
  description: string;
  rules: RecurringEventRule[];
};

const CATEGORY_META: {
  category: RecurringEventCategory | "other";
  title: string;
  description: string;
}[] = [
  {
    category: "fitandremana",
    title: "Fandaharan'ny fitandremana",
    description: "Fotoam-pivavahana sy hetsika ara-pivavahana isam-bolana.",
  },
  {
    category: "sampana",
    title: "Hetsika sampana",
    description: "Fivoriana sy asa ataon'ny sampana isaky ny herinandro na isam-bolana.",
  },
  {
    category: "voamiera",
    title: "Voamiera",
    description: "Asa ataon'ny voamiera mandrafitra ny fiangonana.",
  },
  {
    category: "other",
    title: "Hetsika hafa",
    description: "Hetsika miverimberina tsy voarakitra amin'ny sokajy ambony.",
  },
];

function ruleSortKey(rule: RecurringEventRule): string {
  const week =
    rule.weekOfMonth === "last"
      ? "9"
      : typeof rule.weekOfMonth === "number"
        ? String(rule.weekOfMonth).padStart(2, "0")
        : "0";

  return `${rule.weekday}|${week}|${rule.time}|${rule.title}`;
}

export function groupRecurringRulesByCategory(rules: RecurringEventRule[]): RecurringCategorySection[] {
  const buckets = new Map<RecurringEventCategory | "other", RecurringEventRule[]>();

  for (const rule of rules) {
    const key = rule.category ?? "other";
    const list = buckets.get(key) ?? [];
    list.push(rule);
    buckets.set(key, list);
  }

  return CATEGORY_META.map((meta) => {
    const sectionRules = (buckets.get(meta.category) ?? []).sort((a, b) =>
      ruleSortKey(a).localeCompare(ruleSortKey(b))
    );

    return {
      category: meta.category,
      title: meta.title,
      description: meta.description,
      rules: sectionRules,
    };
  }).filter((section) => section.rules.length > 0);
}
