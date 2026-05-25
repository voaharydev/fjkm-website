import { MapPin } from "lucide-react";

export type HomepageEvent = {
  title: string;
  day: string;
  month: string;
  date: string;
  branch: string;
  location: string;
};

export function HomepageEventRow({ event }: { event: HomepageEvent }) {
  return (
    <article className="border border-border bg-[var(--card)] p-5">
      <div className="flex flex-col gap-5">
        <div className="border-b border-border pb-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-primary">
                {event.date}
              </p>
              <p className="mt-2 text-xl font-black leading-7 text-foreground md:text-2xl">
                {event.title}
              </p>
            </div>

            <span className="w-fit shrink-0 border border-border px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-muted">
              {event.branch}
            </span>
          </div>
        </div>

        <div className="grid gap-3 text-sm font-semibold leading-6 text-foreground/80">
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="text-muted">{event.location}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
