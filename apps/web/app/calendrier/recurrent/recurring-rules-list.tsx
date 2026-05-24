import Link from "next/link";
import { formatRecurrenceLabel, formatRecurrenceNote } from "@/lib/calendar/format-recurrence-label";
import { groupRecurringRulesByCategory } from "@/lib/calendar/group-recurring-by-category";
import type { RecurringEventRule } from "@/lib/calendar/types";
import { eventColorClasses, eventDotClasses } from "../event-colors";

type RecurringRulesListProps = {
  rules: RecurringEventRule[];
};

export function RecurringRulesList({ rules }: RecurringRulesListProps) {
  const sections = groupRecurringRulesByCategory(rules);

  if (sections.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center">
        <p className="text-sm font-semibold text-[var(--foreground)]">Tsy misy hetsika miverimberina</p>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          Ataovy azo jerena ny Google Sheet na apetraho ny onglet Recurring.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-10 pb-16">
      {sections.map((section) => (
        <section className="grid gap-4" key={section.category}>
          <div className="border-b border-[var(--border)] pb-3">
            <h2 className="text-2xl font-extrabold text-[var(--foreground)]">{section.title}</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--muted)]">{section.description}</p>
            <p className="mt-2 text-sm font-semibold text-[var(--muted)]">
              {section.rules.length} hetsika
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {section.rules.map((rule) => {
              const schedule = formatRecurrenceLabel(rule);
              const note = formatRecurrenceNote(rule);

              return (
                <article
                  className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm"
                  key={rule.id}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-1.5 size-2.5 shrink-0 rounded-full ${eventDotClasses[rule.color]}`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold leading-snug text-[var(--foreground)]">
                        {rule.title}
                      </h3>
                      {rule.branch ? (
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--primary)]">
                          {rule.branch}
                        </p>
                      ) : null}
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2 py-1 text-xs font-semibold ${eventColorClasses[rule.color]}`}
                    >
                      {rule.time}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-[var(--foreground)]">{schedule}</p>

                  {note ? <p className="text-xs leading-5 text-[var(--muted)]">{note}</p> : null}

                  {rule.description ? (
                    <p className="text-sm leading-6 text-[var(--muted)]">{rule.description}</p>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export function RecurringPageNav() {
  return (
    <Link
      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline"
      href="/calendrier"
    >
      <svg
        className="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
        aria-hidden="true"
        viewBox="0 0 24 24"
      >
        <path d="m15 18-6-6 6-6" />
      </svg>
      Miverina any amin&apos;ny alimanaka
    </Link>
  );
}
