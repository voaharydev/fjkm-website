"use client";

import { addMonths, format, isSameDay, isSameMonth, subMonths } from "date-fns";
import { fr } from "date-fns/locale";
import { useMemo, useState } from "react";
import { parseLocalDateKey } from "@/lib/calendar/date-utils";
import type { CalendarEvent } from "@/lib/calendar/types";
import { getMonthDays } from "./calendar-data";
import { DayEventsModal } from "./day-events-modal";
import { eventColorClasses } from "./event-colors";

const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

type MonthCalendarProps = {
  events: CalendarEvent[];
  onMonthChange: (month: Date) => void;
  visibleMonth: Date;
};

export function MonthCalendar({ events, onMonthChange, visibleMonth }: MonthCalendarProps) {
  const days = useMemo(() => getMonthDays(visibleMonth), [visibleMonth]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const selectedDateEvents = selectedDate
    ? events.filter((event) => isSameDay(parseLocalDateKey(event.dateKey), selectedDate))
    : [];

  return (
    <section className="overflow-hidden rounded-xl border border-[var(--calendar-border)] bg-[var(--background)]">
      <div className="min-w-0 overflow-x-auto">
        <header className="flex items-center justify-between gap-4 border-b border-[var(--calendar-border)] px-4 py-3">
          <button
            className="grid size-9 place-items-center rounded-full text-[var(--foreground)] hover:bg-[var(--surface)]"
            type="button"
            aria-label="Volana teo aloha"
            onClick={() => {
              onMonthChange(subMonths(visibleMonth, 1));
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
            aria-label="Volana manaraka"
            onClick={() => {
              onMonthChange(addMonths(visibleMonth, 1));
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
        </header>

        <div className="grid min-w-[720px] grid-cols-7 border-b border-[var(--calendar-border)] text-center text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted)] sm:min-w-0 sm:text-xs">
          {weekDays.map((day) => (
            <div className="py-2.5 sm:py-3" key={day}>
              {day}
            </div>
          ))}
        </div>

        <div className="grid min-w-[720px] grid-cols-7 sm:min-w-0">
          {days.map((day) => {
            const dayEvents = events.filter((event) =>
              isSameDay(parseLocalDateKey(event.dateKey), day)
            );
            const isCurrentMonth = isSameMonth(day, visibleMonth);

            return (
              <button
                className="flex h-28 flex-col overflow-hidden border-b border-r border-[var(--calendar-border)] p-2 text-left last:border-r-0 hover:bg-[var(--surface)] sm:h-32 sm:p-3 [&:nth-child(7n)]:border-r-0 [&:nth-last-child(-n+7)]:border-b-0"
                key={day.toISOString()}
                type="button"
                onClick={() => {
                  setSelectedDate(day);
                }}
              >
                <div className="flex h-5 shrink-0 items-start justify-end">
                  <span
                    className={`text-sm font-semibold ${
                      isCurrentMonth ? "text-[var(--foreground)]" : "text-[var(--muted)]/50"
                    }`}
                  >
                    {format(day, "d")}
                  </span>
                </div>

                <div className="mt-2 min-h-0 space-y-1 overflow-hidden">
                  {dayEvents.map((event) => (
                    <article
                      className={`flex min-w-0 items-center gap-1 rounded-md px-2 py-1 text-[11px] leading-none sm:text-xs ${eventColorClasses[event.color]}`}
                      key={event.id}
                    >
                      <span className="shrink-0 font-semibold opacity-80">{event.time}</span>
                      <span className="truncate font-semibold">{event.title}</span>
                    </article>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <DayEventsModal
        date={selectedDate}
        events={selectedDateEvents}
        onClose={() => {
          setSelectedDate(null);
        }}
      />
    </section>
  );
}
