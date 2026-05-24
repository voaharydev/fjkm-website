import type { RecurringEventRule } from "./types";

const WEEKDAY_MG = [
  "Alahady",
  "Alatsinainy",
  "Talata",
  "Alarobia",
  "Alakamisy",
  "Zoma",
  "Asabotsy",
] as const;

const SUNDAY_ORDINAL_MG: Record<number, string> = {
  1: "voalohany",
  2: "faharoa",
  3: "fahatelo",
  4: "fahaefatra",
  5: "fahadimy",
};

export function formatRecurrenceLabel(rule: RecurringEventRule): string {
  const day = WEEKDAY_MG[rule.weekday] ?? "—";

  if (rule.frequency === "weekly") {
    return `Isaky ny ${day}`;
  }

  if (rule.weekOfMonth === "last") {
    return `${day} faran'ny volana`;
  }

  if (typeof rule.weekOfMonth === "number" && rule.weekday === 0) {
    const ordinal = SUNDAY_ORDINAL_MG[rule.weekOfMonth] ?? String(rule.weekOfMonth);

    return `Alahady ${ordinal} isam-bolana`;
  }

  if (typeof rule.weekOfMonth === "number") {
    return `${day}, ${rule.weekOfMonth}e isam-bolana`;
  }

  return day;
}

export function formatRecurrenceNote(rule: RecurringEventRule): string | undefined {
  if (rule.shiftIf5Sundays && rule.weekday === 0) {
    return "Mihemotra dika iray raha misy alahady 5 anatin'ny volana";
  }

  return undefined;
}
