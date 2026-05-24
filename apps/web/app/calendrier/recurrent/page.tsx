import type { Metadata } from "next";
import {
  fetchRecurringRules,
  isCalendarConfigured,
  isRecurringConfigured,
} from "@/lib/calendar/fetch-events";
import { RecurringPageNav, RecurringRulesList } from "./recurring-rules-list";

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
      <section className="mb-8 flex flex-col gap-4">
        <RecurringPageNav />
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">Alimanaka</p>
        <h1 className="max-w-[680px] text-[clamp(32px,4.5vw,56px)] font-extrabold leading-none text-[var(--foreground)]">
          Hetsika miverimberina
        </h1>
        <p className="max-w-2xl text-base leading-7 text-[var(--muted)]">
          Fandaharan&apos;ny fitandremana, hetsika sampana ary voamiera — programme régulier de la
          fiangonana.
        </p>
      </section>

      {error ? (
        <div
          className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-[var(--foreground)]"
          role="alert"
        >
          Tsy afaka mampiditra ny hetsika miverimberina / Impossible de charger le programme récurrent.
        </div>
      ) : null}

      {!configured || !isRecurringConfigured() ? (
        <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm leading-6 text-[var(--muted)]">
          Calendrier récurrent non configuré / Tsy voarindra ny onglet Recurring (
          <code className="text-xs">GOOGLE_SHEET_RECURRING_GID</code>).
        </div>
      ) : null}

      <RecurringRulesList rules={rules} />
    </main>
  );
}
