"use client";

import Link from "next/link";
import { endOfDay, endOfWeek, isWithinInterval, startOfDay, startOfWeek } from "date-fns";
import { ChevronRight } from "lucide-react";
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
    <main className="homepage themed-page min-h-[calc(100svh-var(--site-header-height))] bg-[var(--background)]">
      <section className="home-section flex items-center bg-[var(--background)] md:min-h-[calc(54svh-var(--site-header-height))]">
        <div className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-6 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:py-20 lg:py-24">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-muted">Fiangonana</p>
            <h1 className="max-w-[780px] text-[clamp(42px,8vw,76px)] font-black leading-[0.95] text-foreground">
              Alimanaka
            </h1>
            <p className="max-w-[640px] text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Topimaso amin&apos;ireo hetsika sy fotoana ho avy.
            </p>
          </div>
          <Link className="animated-border-button w-fit" href="/calendrier/recurrent">
            Hetsika miverimberina
            <ChevronRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="home-section">
        <div className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-6 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:py-20 lg:py-24">
          <MonthCalendar
            events={monthEvents}
            onMonthChange={setVisibleMonth}
            visibleMonth={visibleMonth}
          />
          <CurrentWeekPanel days={currentWeekDays} events={currentWeekEvents} />
        </div>
      </section>
    </main>
  );
}
