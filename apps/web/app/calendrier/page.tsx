"use client";

import { isWithinInterval, endOfWeek, startOfWeek } from "date-fns";
import { useMemo, useState } from "react";
import { CurrentWeekPanel } from "./current-week-panel";
import { getCurrentWeekDays, getDummyEvents } from "./calendar-data";
import { MonthCalendar } from "./month-calendar";

export default function Calendrier() {
  const [visibleMonth, setVisibleMonth] = useState(() => new Date());
  const events = useMemo(() => getDummyEvents(visibleMonth), [visibleMonth]);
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
      .filter((event) => isWithinInterval(event.date, week))
      .sort((first, second) => first.date.getTime() - second.date.getTime());
  }, [currentWeekDays, events]);

  return (
    <main className="mx-auto min-h-[calc(100svh-80px)] w-[min(1120px,calc(100%_-_32px))] py-12 max-[700px]:py-8">
      <section className="mb-8 flex flex-col gap-4">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          Calendrier
        </p>
        <h1 className="max-w-[680px] text-[clamp(36px,5vw,64px)] font-extrabold leading-none text-[var(--foreground)]">
          Calendrier
        </h1>
        <p className="max-w-xl text-base leading-7 text-[var(--muted)]">
          Topimaso amin&apos;ireo hetsika sy fotoana ho avy.
        </p>
      </section>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <MonthCalendar
          events={events}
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
