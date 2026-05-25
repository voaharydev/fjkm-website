import { format, isSameDay } from "date-fns";
import { fr } from "date-fns/locale";
import { parseLocalDateKey } from "@/lib/calendar/date-utils";
import type { CalendarEvent } from "@/lib/calendar/types";
import { eventDotClasses } from "./event-colors";

type CurrentWeekPanelProps = {
  days: Date[];
  events: CalendarEvent[];
};

export function CurrentWeekPanel({ days, events }: CurrentWeekPanelProps) {
  return (
    <section className="border border-[var(--calendar-border)] bg-[var(--background)]">
      <div className="border-b border-[var(--calendar-border)] px-4 py-4 sm:px-5">
        <h2 className="text-xs font-black uppercase tracking-[0.18em] text-muted">
          Amin&apos;ity herinandro ity
        </h2>
        <p className="mt-2 text-[clamp(22px,5vw,30px)] font-black leading-tight text-foreground">
          {events.length} hetsika
        </p>
      </div>

      <div className="divide-y divide-[var(--calendar-border)]">
        {days.map((day) => {
          const dayEvents = events.filter((event) =>
            isSameDay(parseLocalDateKey(event.dateKey), day)
          );

          return (
            <section className="px-4 py-4 sm:px-5" key={day.toISOString()}>
              <h3 className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-primary">
                {format(day, "EEE d MMM", { locale: fr })}
              </h3>
              {dayEvents.length > 0 ? (
                <div className="space-y-2">
                  {dayEvents.map((event) => (
                    <article
                      className="grid grid-cols-[56px_minmax(0,1fr)] items-center gap-3 bg-[var(--surface)] px-3 py-3 sm:grid-cols-[72px_minmax(0,1fr)]"
                      key={event.id}
                    >
                      <p className="text-xs font-black uppercase tracking-[0.08em] text-primary">
                        {event.time}
                      </p>
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={`size-2 shrink-0 rounded-full ${eventDotClasses[event.color]}`}
                          aria-hidden="true"
                        />
                        <p className="truncate text-sm font-bold text-foreground sm:text-base">
                          {event.title}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="text-sm font-semibold text-muted">Tsy misy hetsika</p>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}
