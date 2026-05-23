import type { CSSProperties } from "react";
import type { HistoriqueYear } from "../../content/historique";
import { historiqueSectionId } from "../../content/historique";
import { HistoriqueEventItem } from "./format-event";

function stickyHeaderStyle(yearIndex: number): CSSProperties {
  return {
    top: "var(--site-header-height)",
    zIndex: 10 + yearIndex,
  };
}

const stickyHeaderClass =
  "sticky -mx-1 border-b border-[var(--border)] bg-[var(--background)] px-1 py-2 text-lg font-bold uppercase tracking-[0.06em] text-[var(--foreground)] shadow-[0_1px_0_var(--border)] backdrop-blur-sm supports-[backdrop-filter]:bg-[var(--background)]/95 max-[700px]:py-1.5 max-[700px]:text-base";

const sectionScrollMargin =
  "scroll-mt-[var(--historique-scroll-offset)]";

const proseBody =
  "hyphens-auto break-words text-justify [overflow-wrap:anywhere] text-base leading-7 max-[700px]:text-[15px] max-[700px]:leading-[1.65]";

const listBase =
  "flex list-disc flex-col gap-2.5 pl-5 text-[var(--muted)] max-[700px]:gap-3 max-[700px]:pl-4";

const sectionYear =
  "border-t border-[var(--border)] pt-8 max-[700px]:pt-6";

type HistoriqueTimelineProps = {
  years: HistoriqueYear[];
};

export function HistoriqueTimeline({ years }: HistoriqueTimelineProps) {
  return (
    <div>
      <div className="space-y-10 max-[700px]:space-y-8">
        {years.map(({ year, events }, index) => {
          return (
            <section
              key={year}
              id={historiqueSectionId(year)}
              className={`${sectionYear} ${sectionScrollMargin} space-y-3 ${index === 0 ? "border-t-0 pt-0" : ""}`}
            >
              <h2
                className={stickyHeaderClass}
                style={stickyHeaderStyle(index)}
              >
                TAONA {year}
              </h2>
              <ul className={`${listBase} ${proseBody}`}>
                {events.map((event, eventIndex) => (
                  <li key={`${year}-${eventIndex}`}>
                    <HistoriqueEventItem event={event} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
