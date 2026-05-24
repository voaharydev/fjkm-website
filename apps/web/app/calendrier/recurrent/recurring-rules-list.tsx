import Link from "next/link";
import { recurringPageStates } from "@/content/recurring-page";
import { groupRecurringRulesByCategory } from "@/lib/calendar/group-recurring-by-category";
import type { RecurringEventRule } from "@/lib/calendar/types";
import { FitandremanaSchedule } from "./fitandremana-schedule";
import { RecurringActivityCard } from "./recurring-activity-card";

type RecurringRulesListProps = {
  rules: RecurringEventRule[];
};

export function RecurringRulesList({ rules }: RecurringRulesListProps) {
  const sections = groupRecurringRulesByCategory(rules);

  if (sections.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-10 text-center">
        <p className="text-sm font-semibold text-[var(--foreground)]">
          {recurringPageStates.emptyTitle}
        </p>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          {recurringPageStates.emptyBody}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-12 pb-16">
      {sections.map((section) => (
        <section className="grid gap-5" key={section.category}>
          <div className="max-w-2xl border-b border-[var(--border)] pb-4">
            <h2 className="text-2xl font-extrabold text-[var(--foreground)]">{section.title}</h2>
            <p className="mt-2 text-base leading-7 text-[var(--muted)]">{section.description}</p>
          </div>

          {section.category === "fitandremana" ? (
            <FitandremanaSchedule rules={section.rules} />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {section.rules.map((rule) => (
                <RecurringActivityCard key={rule.id} rule={rule} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

export function RecurringPageBreadcrumb() {
  return (
    <nav className="text-sm font-medium text-[var(--muted)]" aria-label="Fil d'Ariane">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            className="transition-colors hover:text-[var(--primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
            href="/calendrier"
          >
            Alimanaka
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-[var(--foreground)]" aria-current="page">
          Hetsika miverimberina
        </li>
      </ol>
    </nav>
  );
}
