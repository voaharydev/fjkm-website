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

const NATURAL_DESCRIPTION_MARKERS = [
  "hariva",
  "maraina",
  "ny volana",
  "zoom",
  "fiangonana",
  "an-trano",
  "an-tranon",
  "ora sy",
  "aorian'ny",
  "farany",
  "faharoa",
  "fahatelo",
  "voalohany",
  "fahaefatra",
  "fahadimy",
];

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

export function formatHumanTime(time: string): string {
  const [hoursPart, minutesPart] = time.split(":");
  const hours = Number(hoursPart);
  const minutes = Number(minutesPart);

  if (Number.isNaN(hours)) {
    return time;
  }

  if (hours === 20 && minutes === 30) {
    return "8 ora sy sasany hariva";
  }

  if (hours >= 18 && minutes === 0) {
    return `${hours - 12} ora hariva`;
  }

  if (hours >= 13 && minutes === 0) {
    return `${hours - 12} ora hariva`;
  }

  if (hours === 12 && minutes === 0) {
    return "12 ora hariva";
  }

  if (hours < 12 && minutes === 30) {
    return `${hours === 0 ? 12 : hours} ora sy sasany maraina`;
  }

  if (hours < 12 && minutes === 0) {
    return `${hours === 0 ? 12 : hours} ora maraina`;
  }

  if (minutes === 0) {
    return `${hours} ora`;
  }

  if (minutes === 30) {
    return `${hours} ora sy sasany`;
  }

  return `${hours} ora ${minutes}`;
}

function isNaturalDescription(description: string | undefined): boolean {
  if (!description?.trim()) {
    return false;
  }

  const lower = description.toLowerCase();

  return NATURAL_DESCRIPTION_MARKERS.some((marker) => lower.includes(marker));
}

export function formatHumanLocation(description: string | undefined): string | undefined {
  if (!description?.trim()) {
    return undefined;
  }

  const parts = description
    .split(/[—–-]/)
    .map((part) => part.trim())
    .filter(Boolean);

  const locationPart = parts.find((part) => {
    const lower = part.toLowerCase();
    return (
      lower.includes("zoom") ||
      lower.includes("fiangonana") ||
      lower.includes("an-trano") ||
      lower.includes("an-tranon")
    );
  });

  if (!locationPart) {
    return undefined;
  }

  if (
    locationPart.toLowerCase().includes("zoom") &&
    locationPart.toLowerCase().includes("fiangonana")
  ) {
    return "Fiangonana na Zoom";
  }

  if (locationPart.toLowerCase().includes("zoom")) {
    return "Amin'ny Zoom";
  }

  if (locationPart.toLowerCase().includes("fiangonana")) {
    return "Ao am-piangonana";
  }

  if (locationPart.toLowerCase().includes("an-trano")) {
    return "An-tranon'ny mpiara-mivavaka";
  }

  return locationPart;
}

export function formatHumanSchedule(rule: RecurringEventRule): string {
  const timePhrase = `manomboka amin'ny ${formatHumanTime(rule.time)}`;
  const day = WEEKDAY_MG[rule.weekday] ?? "—";

  if (rule.frequency === "weekly") {
    const period = rule.time >= "18:00" ? "hariva" : rule.time >= "12:00" ? "hariva" : "";

    if (period) {
      return `Isaky ny ${day} ${period}, ${timePhrase}`;
    }

    return `Isaky ny ${day}, ${timePhrase}`;
  }

  if (rule.weekOfMonth === "last") {
    return `${day} faran'ny volana, ${timePhrase}`;
  }

  if (typeof rule.weekOfMonth === "number" && rule.weekday === 0) {
    const ordinal = SUNDAY_ORDINAL_MG[rule.weekOfMonth] ?? String(rule.weekOfMonth);

    return `Alahady ${ordinal} isam-bolana, ${timePhrase}`;
  }

  if (typeof rule.weekOfMonth === "number") {
    return `${day} ${rule.weekOfMonth} isam-bolana, ${timePhrase}`;
  }

  return `${day}, ${timePhrase}`;
}

export type HumanScheduleDisplay = {
  when: string;
  location?: string;
  note?: string;
};

export function formatHumanScheduleDisplay(rule: RecurringEventRule): HumanScheduleDisplay {
  const note = formatRecurrenceNote(rule);

  if (isNaturalDescription(rule.description)) {
    return {
      when: rule.description!.trim(),
      location: formatHumanLocation(rule.description),
      note,
    };
  }

  return {
    when: formatHumanSchedule(rule),
    location: formatHumanLocation(rule.description),
    note,
  };
}

export function formatSundayOrdinalLabel(rule: RecurringEventRule): string | undefined {
  if (rule.weekday !== 0 || typeof rule.weekOfMonth !== "number") {
    return undefined;
  }

  return `Alahady ${SUNDAY_ORDINAL_MG[rule.weekOfMonth] ?? rule.weekOfMonth}`;
}
