import { format } from "date-fns";
import { fr } from "date-fns/locale";
import type { CalendarEvent } from "@/lib/calendar/types";
import { eventDotClasses } from "./event-colors";

type DayEventsModalProps = {
  date: Date | null;
  events: CalendarEvent[];
  onClose: () => void;
};

export function DayEventsModal({ date, events, onClose }: DayEventsModalProps) {
  if (!date) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-end bg-slate-950/45 px-3 py-3 backdrop-blur-sm sm:place-items-center sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <section
        aria-labelledby="day-events-title"
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-[var(--background)] text-[var(--foreground)] shadow-2xl ring-1 ring-[var(--border)]"
        role="dialog"
        aria-modal="true"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
              Hetsika
            </p>
            <h2 id="day-events-title" className="mt-1 text-lg font-semibold capitalize">
              {format(date, "EEEE d MMMM yyyy", { locale: fr })}
            </h2>
          </div>
          <button
            className="grid size-9 shrink-0 place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
            type="button"
            aria-label="Hidio"
            onClick={onClose}
          >
            <svg
              className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
              aria-hidden="true"
              viewBox="0 0 24 24"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="max-h-[70svh] overflow-y-auto px-5 py-4">
          {events.length > 0 ? (
            <div className="space-y-2">
              {events.map((event) => (
                <article
                  className="grid grid-cols-[56px_minmax(0,1fr)] items-center gap-3 rounded-xl bg-[var(--surface)] p-3"
                  key={event.id}
                >
                  <div className="grid min-h-12 place-items-center rounded-lg bg-[var(--background)] px-2 text-center">
                    <p className="text-sm font-bold text-[var(--primary)]">{event.time}</p>
                  </div>
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className={`size-2.5 shrink-0 rounded-full ${eventDotClasses[event.color]}`}
                        aria-hidden="true"
                      />
                      <h3 className="truncate text-sm font-semibold">{event.title}</h3>
                    </div>
                    {event.recurring ? (
                      <p className="mt-1 text-xs text-[var(--muted)]">Miverimberina / Récurrent</p>
                    ) : null}
                    {event.description ? (
                      <p className="mt-1 text-sm text-[var(--muted)]">{event.description}</p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[var(--surface)] px-4 py-8 text-center">
              <p className="text-sm font-semibold text-[var(--foreground)]">Tsy misy hetsika</p>
              <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                Tsy misy voalahatra amin&apos;ity andro ity.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
