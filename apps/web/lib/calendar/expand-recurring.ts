import { addDays } from "date-fns";
import { formatDateKey } from "./date-utils";
import type { CalendarEvent, RecurringEventRule } from "./types";

function createEventId(ruleId: string, dateKey: string, time: string): string {
  const input = `${ruleId}|${dateKey}|${time}`;
  let hash = 0;

  for (let index = 0; index < input.length; index += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(index);
    hash |= 0;
  }

  return String(Math.abs(hash));
}

function countWeekdaysInMonth(year: number, monthIndex: number, weekday: number): number {
  let count = 0;
  const cursor = new Date(year, monthIndex, 1);

  while (cursor.getMonth() === monthIndex) {
    if (cursor.getDay() === weekday) {
      count += 1;
    }

    cursor.setDate(cursor.getDate() + 1);
  }

  return count;
}

function getNthWeekdayOfMonth(
  year: number,
  monthIndex: number,
  weekday: number,
  n: number
): Date | null {
  let count = 0;
  const cursor = new Date(year, monthIndex, 1);

  while (cursor.getMonth() === monthIndex) {
    if (cursor.getDay() === weekday) {
      count += 1;

      if (count === n) {
        return new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate());
      }
    }

    cursor.setDate(cursor.getDate() + 1);
  }

  return null;
}

function getLastWeekdayOfMonth(year: number, monthIndex: number, weekday: number): Date | null {
  let last: Date | null = null;
  const cursor = new Date(year, monthIndex, 1);

  while (cursor.getMonth() === monthIndex) {
    if (cursor.getDay() === weekday) {
      last = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate());
    }

    cursor.setDate(cursor.getDate() + 1);
  }

  return last;
}

function resolveMonthlyDate(
  year: number,
  monthIndex: number,
  rule: RecurringEventRule
): Date | null {
  if (rule.weekOfMonth === "last") {
    return getLastWeekdayOfMonth(year, monthIndex, rule.weekday);
  }

  if (typeof rule.weekOfMonth !== "number") {
    return null;
  }

  let week = rule.weekOfMonth;

  if (
    rule.weekday === 0 &&
    rule.shiftIf5Sundays &&
    countWeekdaysInMonth(year, monthIndex, 0) === 5
  ) {
    if (week === 3) {
      week = 4;
    } else if (week === 4) {
      week = 5;
    }
  }

  if (week === 5 && rule.weekday === 0 && countWeekdaysInMonth(year, monthIndex, 0) < 5) {
    return null;
  }

  return getNthWeekdayOfMonth(year, monthIndex, rule.weekday, week);
}

function isInRuleRange(dateKey: string, rule: RecurringEventRule): boolean {
  if (rule.startDateKey && dateKey < rule.startDateKey) {
    return false;
  }

  if (rule.endDateKey && dateKey > rule.endDateKey) {
    return false;
  }

  return true;
}

function ruleToEvent(rule: RecurringEventRule, dateKey: string): CalendarEvent {
  return {
    id: createEventId(rule.id, dateKey, rule.time),
    title: rule.title,
    dateKey,
    time: rule.time,
    color: rule.color,
    branch: rule.branch,
    description: rule.description,
    recurring: true,
  };
}

export function expandRecurringRules(
  rules: RecurringEventRule[],
  fromDate: Date,
  toDate: Date
): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  const fromKey = formatDateKey(
    fromDate.getFullYear(),
    fromDate.getMonth() + 1,
    fromDate.getDate()
  );
  const toKey = formatDateKey(toDate.getFullYear(), toDate.getMonth() + 1, toDate.getDate());
  const rangeStart = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const rangeEnd = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate());

  for (const rule of rules) {
    if (rule.frequency === "weekly") {
      let cursor = new Date(rangeStart);

      while (cursor.getDay() !== rule.weekday) {
        cursor = addDays(cursor, 1);
      }

      while (cursor <= rangeEnd) {
        const dateKey = formatDateKey(
          cursor.getFullYear(),
          cursor.getMonth() + 1,
          cursor.getDate()
        );

        if (dateKey >= fromKey && dateKey <= toKey && isInRuleRange(dateKey, rule)) {
          events.push(ruleToEvent(rule, dateKey));
        }

        cursor = addDays(cursor, 7);
      }

      continue;
    }

    let year = rangeStart.getFullYear();
    let monthIndex = rangeStart.getMonth();
    const endYear = rangeEnd.getFullYear();
    const endMonthIndex = rangeEnd.getMonth();

    while (year < endYear || (year === endYear && monthIndex <= endMonthIndex)) {
      const date = resolveMonthlyDate(year, monthIndex, rule);

      if (date) {
        const dateKey = formatDateKey(date.getFullYear(), date.getMonth() + 1, date.getDate());

        if (dateKey >= fromKey && dateKey <= toKey && isInRuleRange(dateKey, rule)) {
          events.push(ruleToEvent(rule, dateKey));
        }
      }

      monthIndex += 1;

      if (monthIndex > 11) {
        monthIndex = 0;
        year += 1;
      }
    }
  }

  return events;
}
