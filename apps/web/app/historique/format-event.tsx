import type { HistoriqueEvent } from "../../content/historique";

/** Bold optional date prefix, or text before first colon. */
export function HistoriqueEventItem({ event }: { event: HistoriqueEvent }) {
  if (event.date) {
    return (
      <>
        <span className="font-semibold text-[var(--foreground)]">
          {event.date}
        </span>
        {`: ${event.text}`}
      </>
    );
  }

  const match = event.text.match(/^(.+?:)\s*/);
  if (!match) {
    return <span className="text-[var(--foreground)]">{event.text}</span>;
  }

  const prefix = match[1];
  const rest = event.text.slice(match[0].length);

  return (
    <>
      <span className="font-semibold text-[var(--foreground)]">{prefix}</span>
      {rest ? ` ${rest}` : null}
    </>
  );
}
