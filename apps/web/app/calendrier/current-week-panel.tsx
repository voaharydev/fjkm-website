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
    <aside className="rounded-xl border border-[var(--calendar-border)] bg-[var(--background)] p-4">
      <div className="mb-4">
        <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          Amin&apos;ity herinandro ity
        </h3>
        <p className="mt-1 text-sm text-[var(--muted)]">{events.length} hetsika</p>
      </div>

      <div className="divide-y divide-[var(--calendar-border)]">
        {days.map((day) => {
          const dayEvents = events.filter((event) =>
            isSameDay(parseLocalDateKey(event.dateKey), day)
          );

          return (
            <section className="py-3 first:pt-0 last:pb-0" key={day.toISOString()}>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--muted)]">
                {format(day, "EEE d MMM", { locale: fr })}
              </h4>
              {dayEvents.length > 0 ? (
                <div className="space-y-2">
                  {dayEvents.map((event) => (
                    <article
                      className="grid grid-cols-[48px_minmax(0,1fr)] items-center gap-3 rounded-lg bg-[var(--surface)] px-3 py-2"
                      key={event.id}
                    >
                      <p className="text-xs font-semibold text-[var(--primary)]">{event.time}</p>
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={`size-2 shrink-0 rounded-full ${eventDotClasses[event.color]}`}
                          aria-hidden="true"
                        />
                        <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                          {event.title}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[var(--muted)]">Tsy misy hetsika</p>
              )}
            </section>
          );
        })}
      </div>
    </aside>
  );
}
