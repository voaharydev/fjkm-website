import { formatDateKey } from "./date-utils";
import type { CalendarEvent, CalendarEventColor } from "./types";

const VALID_COLORS: CalendarEventColor[] = ["blue", "green", "orange", "purple", "rose"];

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

function createEventId(date: string, title: string, time: string): string {
  const input = `${date}|${title}|${time}`;
  let hash = 0;

  for (let index = 0; index < input.length; index += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(index);
    hash |= 0;
  }

  return String(Math.abs(hash));
}

function parseColor(value: string | undefined): CalendarEventColor {
  const normalized = value?.trim().toLowerCase();

  if (normalized && VALID_COLORS.includes(normalized as CalendarEventColor)) {
    return normalized as CalendarEventColor;
  }

  return "blue";
}

function parseDateKey(value: string): string | null {
  const trimmed = value.trim();

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    const date = new Date(year, month - 1, day);

    if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) {
      return formatDateKey(year, month, day);
    }
  }

  const frMatch = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(trimmed);
  if (frMatch) {
    const day = Number(frMatch[1]);
    const month = Number(frMatch[2]);
    const year = Number(frMatch[3]);
    const date = new Date(year, month - 1, day);

    if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) {
      return formatDateKey(year, month, day);
    }
  }

  return null;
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

function normalizeHeader(header: string): string {
  return header.trim().toLowerCase();
}

export function parseSheetCsv(csv: string): CalendarEvent[] {
  const lines = csv
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvRow(lines[0] ?? "").map(normalizeHeader);
  const columnIndex = {
    date: headers.indexOf("date"),
    time: headers.indexOf("time"),
    title: headers.indexOf("title"),
    color: headers.indexOf("color"),
    branch: headers.indexOf("branch"),
    description: headers.indexOf("description"),
  };

  if (columnIndex.date === -1 || columnIndex.time === -1 || columnIndex.title === -1) {
    return [];
  }

  const events: CalendarEvent[] = [];

  for (const line of lines.slice(1)) {
    const cells = parseCsvRow(line);
    const dateValue = cells[columnIndex.date]?.trim();
    const timeValue = cells[columnIndex.time]?.trim();
    const titleValue = cells[columnIndex.title]?.trim();

    if (!dateValue || !timeValue || !titleValue) {
      continue;
    }

    const dateKey = parseDateKey(dateValue);
    const time = parseTime(timeValue);

    if (!dateKey || !time) {
      continue;
    }

    const color = columnIndex.color === -1 ? "blue" : parseColor(cells[columnIndex.color]);
    const branch =
      columnIndex.branch === -1 ? undefined : cells[columnIndex.branch]?.trim() || undefined;
    const description =
      columnIndex.description === -1
        ? undefined
        : cells[columnIndex.description]?.trim() || undefined;

    events.push({
      id: createEventId(dateValue, titleValue, time),
      title: titleValue,
      dateKey,
      time,
      color,
      branch,
      description,
    });
  }

  return events;
}
