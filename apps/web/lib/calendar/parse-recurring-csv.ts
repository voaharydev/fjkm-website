import { fitandremanaWorshipTime } from "@/content/recurring-page";
import { formatDateKey, isValidDateKey } from "./date-utils";
import type {
  CalendarEventColor,
  RecurrenceFrequency,
  RecurringEventRule,
  WeekOfMonth,
} from "./types";

const VALID_COLORS: CalendarEventColor[] = ["blue", "green", "orange", "purple", "rose"];

const VALID_FREQUENCIES: RecurrenceFrequency[] = ["weekly", "monthly"];

const WEEKDAY_ALIASES: Record<string, number> = {
  sunday: 0,
  dimanche: 0,
  alahady: 0,
  monday: 1,
  lundi: 1,
  alatsinainy: 1,
  tuesday: 2,
  mardi: 2,
  talata: 2,
  wednesday: 3,
  mercredi: 3,
  alarobia: 3,
  thursday: 4,
  jeudi: 4,
  alakamisy: 4,
  friday: 5,
  vendredi: 5,
  zoma: 5,
  saturday: 6,
  samedi: 6,
  asabotsy: 6,
};

function parseCsvRow(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];

    if (char === '"') {
      if (inQuotes && line[index + 1] === '"') {
        current += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      fields.push(current);
      current = "";
    } else {
      current += char;
    }
  }

  fields.push(current);
  return fields;
}

function createRuleId(input: string): string {
  let hash = 0;

  for (let index = 0; index < input.length; index += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(index);
    hash |= 0;
  }

  return `recur-${Math.abs(hash)}`;
}

function parseColor(value: string | undefined): CalendarEventColor {
  const normalized = value?.trim().toLowerCase();

  if (normalized && VALID_COLORS.includes(normalized as CalendarEventColor)) {
    return normalized as CalendarEventColor;
  }

  return "blue";
}

function parseTime(value: string): string | null {
  const trimmed = value.trim();
  const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(trimmed);

  if (!match) {
    return null;
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return null;
  }

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function parseDateKey(value: string | undefined): string | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  const trimmed = value.trim();

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    return isValidDateKey(trimmed) ? trimmed : undefined;
  }

  const frMatch = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(trimmed);
  if (frMatch) {
    const day = Number(frMatch[1]);
    const month = Number(frMatch[2]);
    const year = Number(frMatch[3]);
    const dateKey = formatDateKey(year, month, day);
    return isValidDateKey(dateKey) ? dateKey : undefined;
  }

  return undefined;
}

function normalizeHeader(header: string): string {
  return header.trim().toLowerCase();
}

function parseWeekday(value: string): number | null {
  const normalized = value.trim().toLowerCase();
  const weekday = WEEKDAY_ALIASES[normalized];

  return weekday === undefined ? null : weekday;
}

function parseFrequency(value: string): RecurrenceFrequency | null {
  const normalized = value.trim().toLowerCase();

  if (VALID_FREQUENCIES.includes(normalized as RecurrenceFrequency)) {
    return normalized as RecurrenceFrequency;
  }

  return null;
}

function parseWeekOfMonth(value: string | undefined): WeekOfMonth | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  const normalized = value.trim().toLowerCase();

  if (normalized === "last" || normalized === "farany") {
    return "last";
  }

  const week = Number(normalized);

  if (week >= 1 && week <= 5) {
    return week as WeekOfMonth;
  }

  return undefined;
}

function parseShiftIf5Sundays(value: string | undefined): boolean {
  const normalized = value?.trim().toLowerCase();

  return (
    normalized === "yes" || normalized === "true" || normalized === "1" || normalized === "oui"
  );
}

export function parseRecurringSheetCsv(csv: string): RecurringEventRule[] {
  const lines = csv
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvRow(lines[0] ?? "").map(normalizeHeader);
  const columnIndex = {
    frequency: headers.indexOf("frequency"),
    weekday: headers.indexOf("weekday"),
    weekOfMonth: headers.indexOf("week_of_month"),
    shiftIf5Sundays: headers.indexOf("shift_if_5_sundays"),
    time: headers.indexOf("time"),
    title: headers.indexOf("title"),
    color: headers.indexOf("color"),
    category: headers.indexOf("category"),
    branch: headers.indexOf("branch"),
    description: headers.indexOf("description"),
    startDate: headers.indexOf("start_date"),
    endDate: headers.indexOf("end_date"),
  };

  if (
    columnIndex.frequency === -1 ||
    columnIndex.weekday === -1 ||
    columnIndex.time === -1 ||
    columnIndex.title === -1
  ) {
    return [];
  }

  const rules: RecurringEventRule[] = [];

  for (const line of lines.slice(1)) {
    const cells = parseCsvRow(line);
    const frequency = parseFrequency(cells[columnIndex.frequency]?.trim() ?? "");
    const weekday = parseWeekday(cells[columnIndex.weekday]?.trim() ?? "");
    const timeValue = cells[columnIndex.time]?.trim();
    const titleValue = cells[columnIndex.title]?.trim();

    if (!frequency || weekday === null || !timeValue || !titleValue) {
      continue;
    }

    const time = parseTime(timeValue);

    if (!time) {
      continue;
    }

    const weekOfMonth =
      columnIndex.weekOfMonth === -1
        ? undefined
        : parseWeekOfMonth(cells[columnIndex.weekOfMonth]?.trim());

    if (frequency === "monthly" && weekOfMonth === undefined) {
      continue;
    }

    const color = columnIndex.color === -1 ? "blue" : parseColor(cells[columnIndex.color]);
    const categoryValue = cells[columnIndex.category]?.trim().toLowerCase();
    const category =
      columnIndex.category === -1 ||
      (categoryValue !== "fitandremana" &&
        categoryValue !== "sampana" &&
        categoryValue !== "voamiera")
        ? undefined
        : categoryValue;
    const branch =
      columnIndex.branch === -1 ? undefined : cells[columnIndex.branch]?.trim() || undefined;
    const description =
      columnIndex.description === -1
        ? undefined
        : cells[columnIndex.description]?.trim() || undefined;
    const startDateKey =
      columnIndex.startDate === -1 ? undefined : parseDateKey(cells[columnIndex.startDate]?.trim());
    const endDateKey =
      columnIndex.endDate === -1 ? undefined : parseDateKey(cells[columnIndex.endDate]?.trim());
    const shiftIf5Sundays =
      columnIndex.shiftIf5Sundays === -1
        ? undefined
        : parseShiftIf5Sundays(cells[columnIndex.shiftIf5Sundays]?.trim());

    const resolvedTime = category === "fitandremana" ? fitandremanaWorshipTime : time;

    const ruleKey = `${frequency}|${weekday}|${weekOfMonth ?? ""}|${resolvedTime}|${titleValue}`;

    rules.push({
      id: createRuleId(ruleKey),
      title: titleValue,
      time: resolvedTime,
      frequency,
      weekday,
      weekOfMonth,
      shiftIf5Sundays,
      color,
      category,
      branch,
      description,
      startDateKey,
      endDateKey,
    });
  }

  return rules;
}
