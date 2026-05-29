import { CalendarDays, Clock, Map, MapPin } from "lucide-react";
import { ItemTitle } from "@/components/page-primitives";

export type HomepageEvent = {
  title: string;
  day: string;
  month: string;
  date: string;
  branch?: string;
  time?: string;
  location: string;
};

export function HomepageEventRow({ event }: { event: HomepageEvent }) {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    event.location
  )}`;

  return (
    <article className="subtle-shadow overflow-hidden border border-[color-mix(in_srgb,var(--border)_84%,transparent)] bg-[var(--background)]">
      <header className="flex flex-col gap-4 border-b border-dotted border-[color-mix(in_srgb,var(--border)_84%,transparent)] px-5 py-5 sm:flex-row sm:items-start sm:justify-between sm:px-7 sm:py-6 lg:px-8">
        <div className="min-w-0">
          <ItemTitle className="text-foreground">{event.title}</ItemTitle>
        </div>

        {event.branch ? (
          <span className="w-fit max-w-full shrink-0 bg-[color-mix(in_srgb,var(--primary)_18%,transparent)] px-4 py-2 text-sm font-bold uppercase leading-none text-primary">
            {event.branch}
          </span>
        ) : null}
      </header>

      <div className="grid gap-4 px-5 py-5 sm:px-7 sm:py-6 lg:px-8">
        <div className="grid gap-2.5 text-base font-semibold leading-6 text-muted sm:text-lg">
          <div className="flex min-w-0 items-center gap-3">
            <CalendarDays className="size-5 shrink-0 text-muted" aria-hidden="true" />
            <span className="min-w-0">{event.date}</span>
          </div>

          {event.time ? (
            <div className="flex min-w-0 items-center gap-3">
              <Clock className="size-5 shrink-0 text-muted" aria-hidden="true" />
              <span className="min-w-0">{event.time}</span>
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-3 border-t border-dotted border-[color-mix(in_srgb,var(--border)_84%,transparent)] pt-4 text-foreground">
          <MapPin className="size-5 shrink-0 text-primary" aria-hidden="true" />
          <p className="min-w-0 flex-1 text-base font-medium leading-7 sm:text-lg">
            {event.location}
          </p>
          <a
            className="grid size-10 shrink-0 place-items-center text-primary transition-colors hover:bg-[color-mix(in_srgb,var(--primary)_10%,var(--background))]"
            href={mapHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ouvrir la carte pour ${event.location}`}
          >
            <Map className="size-6" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
