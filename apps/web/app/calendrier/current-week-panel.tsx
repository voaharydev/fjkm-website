import { format, isSameDay } from "date-fns";
import { fr } from "date-fns/locale";
import { Eyebrow } from "@fjkm-quebec/ui/page-primitives";
import { formatBranchName } from "@/lib/calendar/branch-names";
import { parseLocalDateKey } from "@/lib/calendar/date-utils";
import type { CalendarEvent } from "@/lib/calendar/types";

type CurrentWeekPanelProps = {
  days: Date[];
  events: CalendarEvent[];
};

export function CurrentWeekPanel({ days, events }: CurrentWeekPanelProps) {
  const daysWithEvents = days
    .map((day) => ({
      day,
      events: events.filter((event) => isSameDay(parseLocalDateKey(event.dateKey), day)),
    }))
    .filter(({ events: dayEvents }) => dayEvents.length > 0);

  return (
    <section>
      <div className="grid gap-10">
        {daysWithEvents.map(({ day, events: dayEvents }) => (
          <section key={day.toISOString()}>
            <Eyebrow as="h3" className="mb-4 text-primary">
              {format(day, "EEEE d MMMM", { locale: fr })}
            </Eyebrow>

            <div className="border-y border-dotted border-[var(--calendar-border)]">
              {dayEvents.map((event) => (
                <CurrentWeekRow event={event} key={event.id} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

function CurrentWeekRow({ event }: { event: CalendarEvent }) {
  const branchName = formatBranchName(event.branch);

  return (
    <article className="group grid gap-3 border-b border-dotted border-[var(--calendar-border)] py-5 last:border-b-0 sm:grid-cols-[132px_minmax(180px,1fr)_minmax(120px,0.72fr)] sm:items-center sm:gap-6">
      <p className="text-2xl font-normal leading-none tabular-nums uppercase tracking-[0.01em] text-foreground sm:text-3xl">
        {event.time}
      </p>

      <div className="min-w-0">
        <h4 className="truncate text-base font-semibold leading-6 text-foreground sm:text-lg">
          {event.title}
        </h4>
        {event.description ? (
          <p className="mt-1 truncate text-sm font-normal leading-5 text-muted transition-colors group-hover:text-foreground">
            {event.description}
          </p>
        ) : null}
      </div>

      <p className="w-fit max-w-full min-w-0 truncate px-0 text-xs font-bold uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-foreground sm:justify-self-end sm:text-right">
        {branchName ?? "FJKM Quebec"}
      </p>
    </article>
  );
}
