import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { formatBranchName } from "@/lib/calendar/branch-names";
import type { CalendarEvent } from "@/lib/calendar/types";

type DayEventsModalProps = {
  date: Date | null;
  events: CalendarEvent[];
  onClose: () => void;
};

export function DayEventsModal({ date, events, onClose }: DayEventsModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!date || !mounted) {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 grid place-items-end bg-slate-950/45 px-3 py-3 backdrop-blur-sm sm:place-items-center sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <section
        aria-labelledby="day-events-title"
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-[var(--background)] text-foreground shadow-2xl ring-1 ring-[var(--border)]"
        role="dialog"
        aria-modal="true"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            <p className="page-eyebrow text-muted">Fandaharam-potoana</p>
            <h2 id="day-events-title" className="mt-1 text-lg font-semibold capitalize">
              {format(date, "EEEE d MMMM yyyy", { locale: fr })}
            </h2>
          </div>
          <button
            className="animated-border-button animated-icon-button grid size-9 shrink-0 place-items-center text-muted hover:text-foreground"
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
            <div className="border-y border-dotted border-[var(--calendar-border)]">
              {events.map((event) => (
                <DayEventRow event={event} key={event.id} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[var(--surface)] px-4 py-8 text-center">
              <p className="text-sm font-semibold text-foreground">Tsy misy fandaharam-potoana</p>
              <p className="body-copy-sm mt-1 text-muted">
                Tsy misy voalahatra amin&apos;ity andro ity.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>,
    document.body
  );
}

function DayEventRow({ event }: { event: CalendarEvent }) {
  const branchName = formatBranchName(event.branch);

  return (
    <article className="group grid gap-2 border-b border-dotted border-[var(--calendar-border)] py-4 last:border-b-0 sm:grid-cols-[84px_minmax(0,1fr)] sm:items-start sm:gap-4">
      <p className="text-2xl font-light uppercase tracking-[0.02em] text-foreground transition-colors group-hover:text-primary">
        {event.time}
      </p>

      <div className="min-w-0">
        <h3 className="truncate text-sm font-bold text-foreground transition-colors group-hover:text-primary sm:text-base">
          {event.title}
        </h3>
        {event.description ? (
          <p className="mt-1 truncate text-sm font-medium text-muted">{event.description}</p>
        ) : null}
        {branchName ? (
          <p className="mt-2 w-fit max-w-full truncate text-[10px] font-black uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-primary">
            {branchName}
          </p>
        ) : null}
      </div>
    </article>
  );
}
