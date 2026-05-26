import { formatBranchName } from "@/lib/calendar/branch-names";
import type { CalendarEvent } from "@/lib/calendar/types";
import { eventColorClasses } from "./event-colors";

type DayEventListItemProps = {
  event: CalendarEvent;
};

export function DayEventListItem({ event }: DayEventListItemProps) {
  const branchName = formatBranchName(event.branch);

  return (
    <article className="group grid gap-2 border-b border-dotted border-[var(--calendar-border)] py-4 last:border-b-0 sm:grid-cols-[84px_minmax(0,1fr)] sm:items-start sm:gap-4">
      <div>
        <p className="text-2xl font-normal leading-none tabular-nums uppercase tracking-[0.01em] text-foreground">
          {event.time}
        </p>
      </div>

      <div className="min-w-0">
        <h3 className="truncate text-sm font-semibold leading-6 text-foreground sm:text-base">
          {event.title}
        </h3>

        {branchName ? (
          <p
            className={`mt-2 w-fit max-w-full truncate px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] ${eventColorClasses[event.color]}`}
          >
            {branchName}
          </p>
        ) : null}
      </div>
    </article>
  );
}
