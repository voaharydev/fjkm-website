import type { CalendarEvent } from "./types";

function eventKey(event: CalendarEvent): string {
  return `${event.dateKey}|${event.time}|${event.title.trim().toLowerCase()}`;
}

export function mergeCalendarEvents(
  oneOffEvents: CalendarEvent[],
  recurringEvents: CalendarEvent[]
): CalendarEvent[] {
  const merged = new Map<string, CalendarEvent>();

  for (const event of recurringEvents) {
    merged.set(eventKey(event), event);
  }

  for (const event of oneOffEvents) {
    merged.set(eventKey(event), event);
  }

  return Array.from(merged.values());
}
