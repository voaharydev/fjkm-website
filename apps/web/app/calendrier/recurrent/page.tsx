import type { Metadata } from "next";
import { FadeReveal } from "@fjkm-quebec/ui/fade-reveal";
import {
  BodyCopy,
  Eyebrow,
  HomeSection,
  PageShell,
  PageTitle,
} from "@fjkm-quebec/ui/page-primitives";
import { recurringPageHero, recurringPageStates } from "@/content/recurring-page";
import {
  fetchRecurringRules,
  isCalendarConfigured,
  isRecurringConfigured,
} from "@/lib/calendar/fetch-events";
import { RecurringPageBreadcrumb, RecurringRulesList } from "./recurring-rules-list";

export const metadata: Metadata = {
  title: "Fandaharam-potoana miverimberina | FJKM Quebec",
  description:
    "Fandaharan'ny fitandremana, fandaharam-potoana sampana ary voamiera — programme des activités récurrentes.",
};

export default async function RecurringEventsPage() {
  const { rules, error } = await fetchRecurringRules();
  const configured = isCalendarConfigured();

  return (
    <PageShell>
      <HomeSection
        tone="soft"
        className="flex items-center md:min-h-[calc(48svh-var(--site-header-height))]"
      >
        <FadeReveal
          className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-6 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:py-20 lg:py-24"
          delay={0}
        >
          <header className="flex max-w-3xl flex-col gap-4">
            <RecurringPageBreadcrumb />
            <Eyebrow className="text-primary">{recurringPageHero.eyebrow}</Eyebrow>
            <PageTitle className="text-foreground">{recurringPageHero.title}</PageTitle>
            <BodyCopy size="lg" className="text-muted">
              {recurringPageHero.intro}
            </BodyCopy>
          </header>

          {error ? (
            <div
              className="max-w-3xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-foreground"
              role="alert"
            >
              {recurringPageStates.error}
            </div>
          ) : null}

          {!configured || !isRecurringConfigured() ? (
            <div className="max-w-3xl border border-border bg-[var(--background)] px-4 py-3 text-sm leading-6 text-muted">
              {recurringPageStates.unconfigured}
            </div>
          ) : null}
        </FadeReveal>
      </HomeSection>

      <RecurringRulesList rules={rules} />
    </PageShell>
  );
}
