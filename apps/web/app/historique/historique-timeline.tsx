import type { HistoriqueYear } from "../../content/historique";
import { historiqueSectionId } from "../../content/historique";
import { HistoriqueEventItem } from "./format-event";

const sectionScrollMargin = "scroll-mt-[var(--historique-scroll-offset)]";

const proseBody = "body-copy hyphens-auto break-words text-justify [overflow-wrap:anywhere]";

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
            <p className="page-eyebrow text-primary">Taona</p>
            <h3 className="subsection-title mt-2 text-foreground">{year}</h3>
          </div>

          <div>
            <ul className={`${listBase} ${proseBody}`}>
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
