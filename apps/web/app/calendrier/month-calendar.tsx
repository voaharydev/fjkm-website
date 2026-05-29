"use client";

import { addMonths, format, isSameDay, isSameMonth, subMonths } from "date-fns";
import { fr } from "date-fns/locale";
import { useMemo, useState } from "react";
import { parseLocalDateKey } from "@/lib/calendar/date-utils";
import type { CalendarEvent } from "@/lib/calendar/types";
import { getMonthDays } from "./calendar-data";
import { DayEventsModal } from "./day-events-modal";
import { eventColorClasses, eventDotClasses } from "./event-colors";

const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

type MonthCalendarProps = {
  events: CalendarEvent[];
  onMonthChange: (month: Date) => void;
  visibleMonth: Date;
};

export function MonthCalendar({ events, onMonthChange, visibleMonth }: MonthCalendarProps) {
  const days = useMemo(() => getMonthDays(visibleMonth), [visibleMonth]);
  const weeks = useMemo(
    () =>
      Array.from({ length: Math.ceil(days.length / 7) }, (_, index) =>
        days.slice(index * 7, index * 7 + 7)
      ),
    [days]
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const selectedDateEvents = selectedDate
    ? events.filter((event) => isSameDay(parseLocalDateKey(event.dateKey), selectedDate))
    : [];

  return (
    <section className="subtle-shadow overflow-hidden rounded-xl border border-[var(--calendar-border)] bg-[var(--surface)]">
      <div className="min-w-0 overflow-x-auto">
        <header className="flex items-center justify-between gap-4 border-b border-[var(--calendar-border)] bg-[var(--background)] px-4 py-3">
          <button
            className="animated-border-button animated-icon-button grid size-9 place-items-center text-foreground"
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

          <p
            className="text-base font-semibold capitalize text-foreground sm:text-lg"
            aria-live="polite"
          >
            {format(visibleMonth, "MMMM yyyy", { locale: fr })}
          </p>

          <button
            className="animated-border-button animated-icon-button grid size-9 place-items-center text-foreground"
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

        <table className="w-full min-w-0 table-fixed border-collapse">
          <caption className="sr-only">
            Alimanaka ho an&apos;ny {format(visibleMonth, "MMMM yyyy", { locale: fr })}
          </caption>
          <thead>
            <tr className="border-b border-[var(--calendar-border)] bg-[var(--background)] text-center text-xs font-semibold uppercase tracking-[0.06em] text-muted">
              {weekDays.map((day) => (
                <th className="py-2.5 sm:py-3" key={day} scope="col">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody key={format(visibleMonth, "yyyy-MM")}>
            {weeks.map((week) => (
              <tr key={week.map((day) => day.toISOString()).join("-")}>
                {week.map((day) => {
                  const dayEvents = events.filter((event) =>
                    isSameDay(parseLocalDateKey(event.dateKey), day)
                  );
                  const isCurrentMonth = isSameMonth(day, visibleMonth);
                  const formattedDay = format(day, "EEEE d MMMM yyyy", { locale: fr });
                  const visibleMobileEvents = dayEvents.slice(0, 3);
                  const hiddenMobileEventsCount = Math.max(dayEvents.length - 3, 0);

                  return (
                    <td
                      className="border-b border-r border-[var(--calendar-border)] p-0 align-top last:border-r-0"
                      key={day.toISOString()}
                    >
                      <button
                        className="flex h-20 w-full min-w-0 flex-col overflow-hidden bg-[var(--background)] p-1.5 text-left transition-colors hover:bg-[var(--surface)] sm:h-32 sm:p-3"
                        type="button"
                        aria-label={`${formattedDay}, ${dayEvents.length} événement${
                          dayEvents.length > 1 ? "s" : ""
                        }`}
                        onClick={() => {
                          setSelectedDate(day);
                        }}
                      >
                        <div className="flex h-5 shrink-0 items-start justify-end">
                          <time
                            dateTime={format(day, "yyyy-MM-dd")}
                            className={`text-xs font-semibold sm:text-sm ${
                              isCurrentMonth ? "text-foreground" : "text-muted/50"
                            }`}
                          >
                            {format(day, "d")}
                          </time>
                        </div>

                        <div className="mt-auto flex min-h-4 items-center gap-0.5 overflow-hidden sm:hidden">
                          {visibleMobileEvents.map((event) => (
                            <span
                              className={`size-1.5 shrink-0 [border-radius:9999px] ${eventDotClasses[event.color]}`}
                              key={event.id}
                              aria-hidden="true"
                            />
                          ))}
                          {hiddenMobileEventsCount > 0 ? (
                            <span className="ml-0.5 text-[10px] font-semibold leading-none text-muted">
                              +{hiddenMobileEventsCount}
                            </span>
                          ) : null}
                        </div>

                        <div className="mt-2 hidden min-h-0 space-y-1 overflow-hidden sm:block">
                          {dayEvents.map((event) => (
                            <span
                              className={`flex min-w-0 items-center gap-1 px-2 py-1 text-xs leading-none ${eventColorClasses[event.color]}`}
                              key={event.id}
                            >
                              <span className="shrink-0 font-semibold opacity-80">
                                {event.time}
                              </span>
                              <span className="truncate font-semibold">{event.title}</span>
                            </span>
                          ))}
                        </div>
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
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
