import { BodyCopy } from "@fjkm-quebec/ui/page-primitives";
import { fitandremanaWorshipTime, fitandremanaTableNote } from "@/content/recurring-page";
import { formatHumanTime, formatSundayOrdinalLabel } from "@/lib/calendar/format-recurrence-label";
import type { RecurringEventRule } from "@/lib/calendar/types";

type FitandremanaScheduleProps = {
  rules: RecurringEventRule[];
};

function fitandremanaSortKey(rule: RecurringEventRule): number {
  if (typeof rule.weekOfMonth === "number") {
    return rule.weekOfMonth;
  }

  return 99;
}

export function FitandremanaSchedule({ rules }: FitandremanaScheduleProps) {
  const sortedRules = [...rules].sort((a, b) => fitandremanaSortKey(a) - fitandremanaSortKey(b));
  const timeLabel = formatHumanTime(fitandremanaWorshipTime);

  return (
    <div className="grid gap-4">
      {timeLabel ? (
        <BodyCopy size="sm" className="text-muted">
          Fotoam-pivavahana isam-bolana — manomboka amin&apos;ny{" "}
          <span className="font-semibold text-foreground">{timeLabel}</span>.
        </BodyCopy>
      ) : null}

      <div className="border-y border-dotted border-[var(--calendar-border)]">
        {sortedRules.map((rule) => {
          const sundayLabel = formatSundayOrdinalLabel(rule) ?? "—";

          return (
            <article
              className="group grid gap-3 border-b border-dotted border-[var(--calendar-border)] py-5 last:border-b-0 sm:grid-cols-[minmax(160px,0.8fr)_minmax(180px,1fr)] sm:items-center sm:gap-6"
              key={rule.id}
            >
              <p className="text-lg font-light capitalize leading-snug text-foreground transition-colors group-hover:text-primary sm:text-xl">
                {sundayLabel}
              </p>
              <h3 className="text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg">
                {rule.title}
              </h3>
            </article>
          );
        })}
      </div>

      <BodyCopy size="sm" className="text-muted">
        {fitandremanaTableNote}
      </BodyCopy>
    </div>
  );
}
