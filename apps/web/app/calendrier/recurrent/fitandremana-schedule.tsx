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
        <p className="text-sm leading-6 text-[var(--muted)]">
          Fotoam-pivavahana isam-bolana — manomboka amin&apos;ny{" "}
          <span className="font-semibold text-[var(--foreground)]">{timeLabel}</span>.
        </p>
      ) : null}

      <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
        <div className="hidden min-w-0 sm:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                <th className="w-[34%] px-4 py-3 text-xs font-bold uppercase tracking-[0.06em] text-[var(--muted)]">
                  Alahady
                </th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-[0.06em] text-[var(--muted)]">
                  Hetsika
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedRules.map((rule, index) => {
                const sundayLabel = formatSundayOrdinalLabel(rule) ?? "—";

                return (
                  <tr
                    className={`border-b border-[var(--border)] last:border-b-0 ${
                      index % 2 === 1 ? "bg-[var(--surface)]/50" : ""
                    }`}
                    key={rule.id}
                  >
                    <td className="px-4 py-4 align-top text-sm font-semibold capitalize text-[var(--foreground)]">
                      {sundayLabel}
                    </td>
                    <td className="px-4 py-4 align-top text-sm leading-6 text-[var(--foreground)]">
                      {rule.title}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-[var(--border)] sm:hidden">
          {sortedRules.map((rule) => {
            const sundayLabel = formatSundayOrdinalLabel(rule) ?? "—";

            return (
              <article className="grid gap-2 px-4 py-4" key={rule.id}>
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-[var(--muted)]">
                  {sundayLabel}
                </p>
                <p className="text-sm leading-6 text-[var(--foreground)]">{rule.title}</p>
              </article>
            );
          })}
        </div>
      </div>

      <p className="text-sm leading-6 text-[var(--muted)]">{fitandremanaTableNote}</p>
    </div>
  );
}
