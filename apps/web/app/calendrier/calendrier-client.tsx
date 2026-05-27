"use client";

import Link from "next/link";
import { endOfDay, endOfWeek, isWithinInterval, startOfDay, startOfWeek } from "date-fns";
import { ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { FadeReveal } from "@fjkm-quebec/ui/fade-reveal";
import {
  BodyCopy,
  Eyebrow,
  HomeSection,
  PageShell,
  PageTitle,
  SectionHeading,
  SectionKicker,
  SectionTitle,
} from "@fjkm-quebec/ui/page-primitives";
import { parseLocalDateKey } from "@/lib/calendar/date-utils";
import { expandRecurringRules } from "@/lib/calendar/expand-recurring";
import { mergeCalendarEvents } from "@/lib/calendar/merge-events";
import type { CalendarEvent, RecurringEventRule } from "@/lib/calendar/types";
import { CurrentWeekPanel } from "./current-week-panel";
import { getCurrentWeekDays, getMonthDays } from "./calendar-data";
import { MonthCalendar } from "./month-calendar";

type CalendrierClientProps = {
  configured: boolean;
  fetchError?: boolean;
  initialEvents: CalendarEvent[];
  recurringRules: RecurringEventRule[];
};

export function CalendrierClient({ initialEvents, recurringRules }: CalendrierClientProps) {
  const [visibleMonth, setVisibleMonth] = useState(() => new Date());

  const events = useMemo(() => {
    const days = getMonthDays(visibleMonth);
    const firstDay = days[0];
    const lastDay = days[days.length - 1];

    if (!firstDay || !lastDay) {
      return mergeCalendarEvents(initialEvents, []);
    }

    const expanded = expandRecurringRules(recurringRules, firstDay, lastDay);
    return mergeCalendarEvents(initialEvents, expanded);
  }, [initialEvents, recurringRules, visibleMonth]);

  const monthEvents = useMemo(() => {
    const days = getMonthDays(visibleMonth);
    const firstDay = days[0];
    const lastDay = days[days.length - 1];

    if (!firstDay || !lastDay) {
      return [];
    }

    const interval = { start: startOfDay(firstDay), end: endOfDay(lastDay) };

    return events.filter((event) => isWithinInterval(parseLocalDateKey(event.dateKey), interval));
  }, [events, visibleMonth]);

  const currentWeekDays = useMemo(() => getCurrentWeekDays(visibleMonth), [visibleMonth]);

  const currentWeekEvents = useMemo(() => {
    const firstDay = currentWeekDays[0];

    if (!firstDay) {
      return [];
    }

    const week = {
      start: startOfWeek(firstDay, { weekStartsOn: 1 }),
      end: endOfWeek(firstDay, { weekStartsOn: 1 }),
    };

    return events
      .filter((event) => isWithinInterval(parseLocalDateKey(event.dateKey), week))
      .sort((first, second) => {
        const dateCompare = first.dateKey.localeCompare(second.dateKey);

        if (dateCompare !== 0) {
          return dateCompare;
        }

        return first.time.localeCompare(second.time);
      });
  }, [currentWeekDays, events]);

  return (
    <PageShell>
      <HomeSection
        tone="soft"
        className="flex items-center md:min-h-[calc(54svh-var(--site-header-height))]"
      >
        <FadeReveal
          className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-6 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:py-20 lg:py-24"
          delay={0}
        >
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-primary">Fiangonana</Eyebrow>
            <PageTitle className="max-w-[780px] text-foreground">Alimanaka</PageTitle>
            <BodyCopy size="lg" className="max-w-[640px] text-muted">
              Topimaso amin&apos;ireo fandaharam-potoana sy fotoana ho avy.
            </BodyCopy>
          </div>
          <Link className="animated-border-button w-fit" href="/calendrier/recurrent">
            Fandaharam-potoana miverimberina
            <ChevronRight className="size-4" aria-hidden="true" />
          </Link>
        </FadeReveal>
      </HomeSection>

      <HomeSection
        tone="tint"
        className="flex items-center lg:min-h-[calc(100svh-var(--site-header-height))]"
      >
        <FadeReveal
          className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-8 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:gap-10 md:py-20 lg:py-24"
          delay={120}
        >
          <FadeReveal className="flex max-w-3xl flex-col gap-4" delay={180}>
            <SectionHeading>
              <SectionKicker>Fandaharam-potoana</SectionKicker>
              <SectionTitle className="text-foreground">Alimanaka mandritra ny taona</SectionTitle>
            </SectionHeading>
            <BodyCopy className="text-muted">
              Safidio ny volana hijerena ireo fotoana efa voasoratra sy ireo fandaharam-potoana
              miverimberina.
            </BodyCopy>
          </FadeReveal>

          <FadeReveal delay={260}>
            <MonthCalendar
              events={monthEvents}
              onMonthChange={setVisibleMonth}
              visibleMonth={visibleMonth}
            />
          </FadeReveal>
        </FadeReveal>
      </HomeSection>

      {currentWeekEvents.length > 0 ? (
        <HomeSection tone="soft" className="flex items-center">
          <FadeReveal
            className="mx-auto flex w-[min(1120px,calc(100%_-_48px))] flex-col gap-8 py-14 sm:w-[min(1120px,calc(100%_-_32px))] sm:py-16 md:gap-10 md:py-20 lg:py-24"
            delay={340}
          >
            <FadeReveal className="max-w-3xl" delay={400}>
              <SectionHeading>
                <SectionKicker>Herinandro</SectionKicker>
                <SectionTitle className="text-foreground">
                  Fandaharam-potoana amin&apos;ity herinandro ity.
                </SectionTitle>
              </SectionHeading>
            </FadeReveal>

            <FadeReveal delay={480}>
              <CurrentWeekPanel days={currentWeekDays} events={currentWeekEvents} />
            </FadeReveal>
          </FadeReveal>
        </HomeSection>
      ) : null}
    </PageShell>
  );
}
