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
      <section className="home-section flex items-center bg-[var(--surface)] md:min-h-[calc(52svh-var(--site-header-height))]">
        <div className="mx-auto w-[min(1120px,calc(100%_-_48px))] py-14 text-center sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:py-20 lg:py-24">
          <p className="text-sm font-semibold text-foreground">{recurringPageStates.emptyTitle}</p>
          <p className="mx-auto mt-2 max-w-[560px] text-sm leading-6 text-muted">
            {recurringPageStates.emptyBody}
          </p>
        </div>
      </section>
    );
  }

  return (
    <div aria-label="Liste des activités récurrentes">
      {sections.map((section, index) => (
        <section
          className={`home-section flex items-center ${
            index % 2 === 0 ? "bg-[var(--surface)]" : "bg-[var(--background)]"
          } md:min-h-[calc(100svh-var(--site-header-height))]`}
          key={section.category}
        >
          <div className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-8 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:gap-10 md:py-20 lg:py-24">
            <div className="flex max-w-3xl flex-col gap-4">
              <h2 className="section-title text-foreground">{section.title}</h2>
              <p className="body-copy text-muted">{section.description}</p>
            </div>

            {section.category === "fitandremana" ? (
              <FitandremanaSchedule rules={section.rules} />
            ) : (
              <div className="border-y border-dotted border-[var(--calendar-border)]">
                {section.rules.map((rule) => (
                  <RecurringActivityCard key={rule.id} rule={rule} />
                ))}
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

export function RecurringPageBreadcrumb() {
  return (
    <nav className="text-sm font-medium text-muted" aria-label="Fil d'Ariane">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            className="transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
            href="/calendrier"
          >
            Alimanaka
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-foreground" aria-current="page">
          Fandaharam-potoana miverimberina
        </li>
      </ol>
    </nav>
  );
}
