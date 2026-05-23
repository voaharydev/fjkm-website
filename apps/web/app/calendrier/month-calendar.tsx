"use client";

import {
  addDays,
  addMonths,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { fr } from "date-fns/locale";
import { useMemo, useState } from "react";

type CalendarEvent = {
  id: number;
  title: string;
  date: Date;
  time: string;
};

const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

function getMonthDays(month: Date) {
  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
  const end = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
  const days: Date[] = [];

  for (let day = start; day <= end; day = addDays(day, 1)) {
    days.push(day);
  }

  return days;
}

function getDummyEvents(month: Date): CalendarEvent[] {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  return [
    {
      id: 1,
      title: "Culte dominical",
      date: new Date(year, monthIndex, 3),
      time: "10:00",
    },
    {
      id: 2,
      title: "Étude biblique",
      date: new Date(year, monthIndex, 9),
      time: "19:00",
    },
    {
      id: 3,
      title: "Répétition chorale",
      date: new Date(year, monthIndex, 15),
      time: "18:30",
    },
    {
      id: 4,
      title: "Réunion des branches",
      date: new Date(year, monthIndex, 21),
      time: "14:00",
    },
    {
      id: 5,
      title: "Prière en ligne",
      date: new Date(year, monthIndex, 27),
      time: "20:00",
    },
  ];
}

export function MonthCalendar() {
  const [visibleMonth, setVisibleMonth] = useState(() => new Date());
  const days = useMemo(() => getMonthDays(visibleMonth), [visibleMonth]);
  const events = useMemo(() => getDummyEvents(visibleMonth), [visibleMonth]);

  return (
    <section className="overflow-hidden rounded-xl border border-[var(--calendar-border)] bg-[var(--background)]">
      <div className="flex items-center justify-between gap-4 border-b border-[var(--calendar-border)] px-4 py-3">
        <button
          className="grid size-9 place-items-center rounded-full text-[var(--foreground)] hover:bg-[var(--surface)]"
          type="button"
          aria-label="Mois précédent"
          onClick={() => {
            setVisibleMonth((current) => subMonths(current, 1));
          }}
        >
          <svg
            className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <h2 className="text-base font-semibold capitalize text-[var(--foreground)] sm:text-lg">
          {format(visibleMonth, "MMMM yyyy", { locale: fr })}
        </h2>

        <button
          className="grid size-9 place-items-center rounded-full text-[var(--foreground)] hover:bg-[var(--surface)]"
          type="button"
          aria-label="Mois suivant"
          onClick={() => {
            setVisibleMonth((current) => addMonths(current, 1));
          }}
        >
          <svg
            className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
            aria-hidden="true"
            viewBox="0 0 24 24"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-7 border-b border-[var(--calendar-border)] text-center text-xs font-semibold uppercase tracking-[0.06em] text-[var(--muted)]">
        {weekDays.map((day) => (
          <div className="py-3" key={day}>
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {days.map((day) => {
          const dayEvents = events.filter((event) => isSameDay(event.date, day));
          const isCurrentMonth = isSameMonth(day, visibleMonth);

          return (
            <div
              className="min-h-28 border-b border-r border-[var(--calendar-border)] p-2 last:border-r-0 sm:min-h-32 sm:p-3 [&:nth-child(7n)]:border-r-0 [&:nth-last-child(-n+7)]:border-b-0"
              key={day.toISOString()}
            >
              <span
                className={`text-sm font-semibold ${
                  isCurrentMonth ? "text-[var(--foreground)]" : "text-[var(--muted)]/50"
                }`}
              >
                {format(day, "d")}
              </span>

              <div className="mt-2 space-y-1.5">
                {dayEvents.map((event) => (
                  <article
                    className="rounded-md bg-[var(--primary)]/10 px-2 py-1 text-xs leading-snug text-[var(--primary)]"
                    key={event.id}
                  >
                    <p className="font-semibold">{event.title}</p>
                    <p className="text-[11px] opacity-80">{event.time}</p>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
