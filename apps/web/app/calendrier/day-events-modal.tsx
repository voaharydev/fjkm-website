import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { BodyCopy, Eyebrow } from "@fjkm-quebec/ui/page-primitives";
import type { CalendarEvent } from "@/lib/calendar/types";
import { DayEventListItem } from "./day-event-list-item";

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
      className="fixed inset-0 z-50 grid place-items-end bg-black/50 px-3 py-3 backdrop-blur-sm sm:place-items-center sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <section
        aria-labelledby="day-events-title"
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-[var(--background)] text-foreground shadow-2xl ring-1 ring-[var(--calendar-border)]"
        role="dialog"
        aria-modal="true"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--calendar-border)] bg-[var(--background)] px-5 py-4">
          <div>
            <Eyebrow className="text-muted">Fandaharam-potoana</Eyebrow>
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
            <div className="grid gap-3">
              {events.map((event) => (
                <DayEventListItem event={event} key={event.id} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[var(--background)] px-4 py-8 text-center">
              <p className="text-sm font-semibold text-foreground">Tsy misy fandaharam-potoana</p>
              <BodyCopy size="sm" className="mt-1 text-muted">
                Tsy misy voalahatra amin&apos;ity andro ity.
              </BodyCopy>
            </div>
          )}
        </div>
      </section>
    </div>,
    document.body
  );
}
