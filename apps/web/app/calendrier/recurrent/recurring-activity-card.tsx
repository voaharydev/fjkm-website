import { formatBranchName } from "@/lib/calendar/branch-names";
import { formatHumanScheduleDisplay } from "@/lib/calendar/format-recurrence-label";
import type { RecurringEventRule } from "@/lib/calendar/types";

type RecurringActivityCardProps = {
  rule: RecurringEventRule;
};

function shouldShowLocation(when: string, location: string | undefined): boolean {
  if (!location) {
    return false;
  }

  const lower = when.toLowerCase();

  return (
    !lower.includes("zoom") &&
    !lower.includes("fiangonana") &&
    !lower.includes("an-trano") &&
    !lower.includes("an-tranon")
  );
}

export function RecurringActivityCard({ rule }: RecurringActivityCardProps) {
  const branchName = formatBranchName(rule.branch);
  const { when, location, note } = formatHumanScheduleDisplay(rule);
  const showLocation = shouldShowLocation(when, location);

  return (
    <article className="group grid gap-3 border-b border-dotted border-[var(--calendar-border)] py-5 last:border-b-0 sm:grid-cols-[minmax(180px,1fr)_minmax(120px,0.72fr)] sm:items-center sm:gap-6">
      <div className="min-w-0">
        <p className="text-lg font-light leading-snug text-foreground transition-colors group-hover:text-primary sm:text-xl">
          {when}
        </p>
        <h3 className="truncate text-base font-bold text-foreground transition-colors group-hover:text-primary sm:text-lg">
          {rule.title}
        </h3>
        {showLocation ? (
          <p className="mt-1 truncate text-sm font-medium text-muted">{location}</p>
        ) : null}
        {note ? <p className="mt-1 truncate text-xs italic text-muted">{note}</p> : null}
      </div>

      <p className="w-fit max-w-full min-w-0 truncate px-0 text-xs font-black uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-primary sm:justify-self-end sm:text-right">
        {branchName ?? "FJKM Quebec"}
      </p>
    </article>
  );
}
