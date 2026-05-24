"use client";

import Link from "next/link";
import { endOfDay, endOfWeek, isWithinInterval, startOfDay, startOfWeek } from "date-fns";
import { useMemo, useState } from "react";
import { parseLocalDateKey } from "@/lib/calendar/date-utils";
import { expandRecurringRules } from "@/lib/calendar/expand-recurring";
import { mergeCalendarEvents } from "@/lib/calendar/merge-events";
import type { CalendarEvent, RecurringEventRule } from "@/lib/calendar/types";
import { CurrentWeekPanel } from "./current-week-panel";
import { getCurrentWeekDays, getMonthDays } from "./calendar-data";
import { MonthCalendar } from "./month-calendar";

type CalendrierClientProps = {
  configured: boolean;
  fetchError?: boolean;
  initialEvents: CalendarEvent[];
  recurringRules: RecurringEventRule[];
};

export function CalendrierClient({
  configured,
  fetchError,
  initialEvents,
  recurringRules,
}: CalendrierClientProps) {
  const [visibleMonth, setVisibleMonth] = useState(() => new Date());

  const events = useMemo(() => {
    const days = getMonthDays(visibleMonth);
    const firstDay = days[0];
    const lastDay = days[days.length - 1];

    if (!firstDay || !lastDay) {
      return mergeCalendarEvents(initialEvents, []);
    }

    const expanded = expandRecurringRules(recurringRules, firstDay, lastDay);
    return mergeCalendarEvents(initialEvents, expanded);
  }, [initialEvents, recurringRules, visibleMonth]);

  const monthEvents = useMemo(() => {
    const days = getMonthDays(visibleMonth);
    const firstDay = days[0];
    const lastDay = days[days.length - 1];

    if (!firstDay || !lastDay) {
      return [];
    }

    const interval = { start: startOfDay(firstDay), end: endOfDay(lastDay) };

    return events.filter((event) => isWithinInterval(parseLocalDateKey(event.dateKey), interval));
  }, [events, visibleMonth]);

  const currentWeekDays = useMemo(() => getCurrentWeekDays(visibleMonth), [visibleMonth]);

  const currentWeekEvents = useMemo(() => {
    const firstDay = currentWeekDays[0];

    if (!firstDay) {
      return [];
    }

    const week = {
      start: startOfWeek(firstDay, { weekStartsOn: 1 }),
      end: endOfWeek(firstDay, { weekStartsOn: 1 }),
    };

    return events
      .filter((event) => isWithinInterval(parseLocalDateKey(event.dateKey), week))
      .sort((first, second) => {
        const dateCompare = first.dateKey.localeCompare(second.dateKey);

        if (dateCompare !== 0) {
          return dateCompare;
        }

        return first.time.localeCompare(second.time);
      });
  }, [currentWeekDays, events]);

  const showUnconfiguredState =
    !configured && events.length === 0 && recurringRules.length === 0 && !fetchError;

  return (
    <main className="mx-auto min-h-[calc(100svh-80px)] w-[min(1120px,calc(100%_-_32px))] py-12 max-[700px]:py-8">
      <section className="mb-8 flex flex-col gap-4">
        <h1 className="max-w-[680px] text-[clamp(36px,5vw,64px)] font-extrabold leading-none text-[var(--foreground)]">
          Alimanaka
        </h1>
        <p className="max-w-xl text-base leading-7 text-[var(--muted)]">
          Topimaso amin&apos;ireo hetsika sy fotoana ho avy.
        </p>
        <Link
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
          href="/calendrier/recurrent"
        >
          Hetsika miverimberina
          <svg
            className="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </Link>
      </section>

      {fetchError ? (
        <div
          className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-[var(--foreground)]"
          role="alert"
        >
          Tsy afaka mampiditra ny alimanaka / Impossible de charger le calendrier. Andramo indray
          afaka kelikely.
        </div>
      ) : null}

      {showUnconfiguredState ? (
        <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm leading-6 text-[var(--muted)]">
          Calendrier non configuré / Tsy voarindra ny alimanaka.
        </div>
      ) : null}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <MonthCalendar
          events={monthEvents}
          onMonthChange={setVisibleMonth}
          visibleMonth={visibleMonth}
        />
        <div className="lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto">
          <CurrentWeekPanel days={currentWeekDays} events={currentWeekEvents} />
        </div>
      </div>
    </main>
  );
}
