import type { FetchCalendarResult } from "./types";

function readEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

async function fetchSheetCsv(sheetId: string, gid: string): Promise<{ csv: string; ok: boolean }> {
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
  const response = await fetch(url, { next: { revalidate: 300 } });

  if (!response.ok) {
    return { csv: "", ok: false };
  }

  return { csv: await response.text(), ok: true };
}

export async function fetchCalendarEvents(): Promise<FetchCalendarResult> {
  const sheetId = readEnv("GOOGLE_SHEET_ID");
  const gid = readEnv("GOOGLE_SHEET_GID") ?? "0";
  const recurringGid = readEnv("GOOGLE_SHEET_RECURRING_GID");

  if (!sheetId) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[calendar] GOOGLE_SHEET_ID is not configured");
    }

    return { events: [], recurringRules: [] };
  }

  try {
    const [{ parseRecurringSheetCsv }, { parseSheetCsv }] = await Promise.all([
      import("./parse-recurring-csv"),
      import("./parse-sheet-csv"),
    ]);
    const fetches = [fetchSheetCsv(sheetId, gid)];

    if (recurringGid) {
      fetches.push(fetchSheetCsv(sheetId, recurringGid));
    }

    const results = await Promise.all(fetches);
    const oneOffResult = results[0];

    if (!oneOffResult?.ok) {
      console.error("[calendar] Failed to fetch one-off Google Sheet tab");
      return { events: [], recurringRules: [], error: true };
    }

    const events = parseSheetCsv(oneOffResult.csv);
    const recurringResult = results[1];
    const recurringRules =
      recurringGid && recurringResult?.ok ? parseRecurringSheetCsv(recurringResult.csv) : [];

    if (recurringGid && recurringResult && !recurringResult.ok) {
      console.error("[calendar] Failed to fetch recurring Google Sheet tab");
      return { events, recurringRules: [], error: true };
    }

    if (
      process.env.NODE_ENV === "development" &&
      events.length === 0 &&
      oneOffResult.csv.trim().includes(",")
    ) {
      console.warn(
        "[calendar] CSV fetched but no one-off events parsed — check column headers (date, time, title)"
      );
    }

    if (
      process.env.NODE_ENV === "development" &&
      recurringGid &&
      recurringRules.length === 0 &&
      recurringResult?.csv.trim().includes(",")
    ) {
      console.warn(
        "[calendar] Recurring CSV fetched but no rules parsed — check column headers (frequency, weekday, time, title)"
      );
    }

    return { events, recurringRules };
  } catch (error) {
    console.error("[calendar] Failed to fetch Google Sheet:", error);
    return { events: [], recurringRules: [], error: true };
  }
}

export function isCalendarConfigured(): boolean {
  return Boolean(readEnv("GOOGLE_SHEET_ID"));
}

export function isRecurringConfigured(): boolean {
  return Boolean(readEnv("GOOGLE_SHEET_ID") && readEnv("GOOGLE_SHEET_RECURRING_GID"));
}

export async function fetchRecurringRules(): Promise<{
  rules: FetchCalendarResult["recurringRules"];
  error?: boolean;
}> {
  const sheetId = readEnv("GOOGLE_SHEET_ID");
  const recurringGid = readEnv("GOOGLE_SHEET_RECURRING_GID");

  if (!sheetId || !recurringGid) {
    return { rules: [] };
  }

  try {
    const { parseRecurringSheetCsv } = await import("./parse-recurring-csv");
    const result = await fetchSheetCsv(sheetId, recurringGid);

    if (!result.ok) {
      console.error("[calendar] Failed to fetch recurring Google Sheet tab");
      return { rules: [], error: true };
    }

    return { rules: parseRecurringSheetCsv(result.csv) };
  } catch (error) {
    console.error("[calendar] Failed to fetch recurring Google Sheet:", error);
    return { rules: [], error: true };
  }
}
