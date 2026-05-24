import { formatBranchName } from "@/lib/calendar/branch-names";
import { formatHumanScheduleDisplay } from "@/lib/calendar/format-recurrence-label";
import type { RecurringEventRule } from "@/lib/calendar/types";
import { eventDotClasses } from "../event-colors";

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
    <article className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
      <p className="text-sm font-medium leading-6 text-[var(--foreground)]">{when}</p>

      <div className="flex items-start gap-3">
        <span
          className={`mt-2 size-2.5 shrink-0 rounded-full ${eventDotClasses[rule.color]}`}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold leading-snug text-[var(--foreground)]">
            {rule.title}
          </h3>
          {branchName ? (
            <p className="mt-2 text-sm font-semibold text-[var(--primary)]">{branchName}</p>
          ) : null}
        </div>
      </div>

      {showLocation ? (
        <p className="text-sm text-[var(--muted)]">
          <span className="font-semibold text-[var(--foreground)]">Toerana :</span> {location}
        </p>
      ) : null}

      {note ? <p className="text-xs italic leading-5 text-[var(--muted)]">{note}</p> : null}
    </article>
  );
}
