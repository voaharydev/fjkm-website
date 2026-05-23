import { parseSheetCsv } from "./parse-sheet-csv";
import type { FetchCalendarResult } from "./types";

export async function fetchCalendarEvents(): Promise<FetchCalendarResult> {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const gid = process.env.GOOGLE_SHEET_GID ?? "0";

  if (!sheetId) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[calendar] GOOGLE_SHEET_ID is not configured");
    }

    return { events: [] };
  }

  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;

  try {
    const response = await fetch(url, { next: { revalidate: 300 } });

    if (!response.ok) {
      console.error(
        "[calendar] Failed to fetch Google Sheet:",
        response.status,
        response.statusText
      );
      return { events: [], error: true };
    }

    const csv = await response.text();
    const events = parseSheetCsv(csv);

    if (process.env.NODE_ENV === "development" && events.length === 0 && csv.trim().includes(",")) {
      console.warn(
        "[calendar] CSV fetched but no events parsed — check column headers (date, time, title)"
      );
    }

    return { events };
  } catch (error) {
    console.error("[calendar] Failed to fetch Google Sheet:", error);
    return { events: [], error: true };
  }
}

export function isCalendarConfigured(): boolean {
  return Boolean(process.env.GOOGLE_SHEET_ID);
}
