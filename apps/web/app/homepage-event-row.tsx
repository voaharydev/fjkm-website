import { Clock, MapPin } from "lucide-react";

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
  return (
    <article className="home-event-row grid gap-px bg-[color-mix(in_srgb,var(--border)_62%,transparent)]">
      <div className="bg-[var(--background)] p-5 sm:p-6 lg:p-8">
        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="page-eyebrow text-primary">{event.date}</p>
              <h3 className="item-title mt-2 text-foreground">{event.title}</h3>
            </div>

            {event.branch ? (
              <span className="w-fit max-w-full shrink-0 bg-[var(--background)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                {event.branch}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="grid gap-3 bg-[var(--background)] p-5 text-sm font-semibold leading-6 text-foreground/80 sm:p-6 lg:p-8">
        {event.time ? (
          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{event.time}</span>
          </div>
        ) : null}
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-muted">{event.location}</span>
        </div>
      </div>
    </article>
  );
}
