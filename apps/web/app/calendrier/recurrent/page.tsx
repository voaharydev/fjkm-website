import type { Metadata } from "next";
import { recurringPageHero, recurringPageStates } from "@/content/recurring-page";
import {
  fetchRecurringRules,
  isCalendarConfigured,
  isRecurringConfigured,
} from "@/lib/calendar/fetch-events";
import { RecurringPageBreadcrumb, RecurringRulesList } from "./recurring-rules-list";

export const metadata: Metadata = {
  title: "Hetsika miverimberina | FJKM Quebec",
  description:
    "Fandaharan'ny fitandremana, hetsika sampana ary voamiera — programme des activités récurrentes.",
};

export default async function RecurringEventsPage() {
  const { rules, error } = await fetchRecurringRules();
  const configured = isCalendarConfigured();

  return (
    <main className="mx-auto min-h-[calc(100svh-80px)] w-[min(1120px,calc(100%_-_32px))] py-12 max-[700px]:py-8">
      <header className="mb-10 flex max-w-3xl flex-col gap-4 max-[700px]:mb-8">
        <RecurringPageBreadcrumb />
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          {recurringPageHero.eyebrow}
        </p>
        <h1 className="text-[clamp(32px,4.5vw,56px)] font-extrabold leading-tight text-[var(--foreground)]">
          {recurringPageHero.title}
        </h1>
        <p className="text-base leading-7 text-[var(--muted)]">{recurringPageHero.intro}</p>
      </header>

      {error ? (
        <div
          className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-[var(--foreground)]"
          role="alert"
        >
          {recurringPageStates.error}
        </div>
      ) : null}

      {!configured || !isRecurringConfigured() ? (
        <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm leading-6 text-[var(--muted)]">
          {recurringPageStates.unconfigured}
        </div>
      ) : null}

      <RecurringRulesList rules={rules} />
    </main>
  );
}
