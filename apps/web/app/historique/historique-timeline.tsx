import { Eyebrow, SubsectionTitle } from "@fjkm-quebec/ui/page-primitives";
import type { HistoriqueYear } from "../../content/historique";
import { historiqueSectionId } from "../../content/historique";
import { HistoriqueEventItem } from "./format-event";

const sectionScrollMargin = "scroll-mt-[var(--historique-scroll-offset)]";

const listBase = "flex list-disc flex-col gap-3 pl-5 text-muted marker:text-primary sm:gap-3.5";

type HistoriqueTimelineProps = {
  years: HistoriqueYear[];
};

export function HistoriqueTimeline({ years }: HistoriqueTimelineProps) {
  return (
    <div className="flex flex-col" aria-label="Chronologie historique">
      {years.map(({ year, events }) => (
        <section
          key={year}
          id={historiqueSectionId(year)}
          className={`grid border-t border-[color-mix(in_srgb,var(--border)_62%,transparent)] py-8 first:border-t-0 first:pt-0 sm:py-10 ${sectionScrollMargin}`}
        >
          <div className="pb-4">
            <Eyebrow className="text-primary">Taona</Eyebrow>
            <SubsectionTitle as="h3" className="mt-2 text-foreground">
              {year}
            </SubsectionTitle>
          </div>

          <div>
            <ul
              className={`${listBase} hyphens-auto break-words text-justify text-base leading-[1.75] [overflow-wrap:anywhere] max-[700px]:text-[0.9375rem] max-[700px]:leading-[1.65]`}
            >
              {events.map((event, eventIndex) => (
                <li key={`${year}-${eventIndex}`}>
                  <HistoriqueEventItem event={event} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
