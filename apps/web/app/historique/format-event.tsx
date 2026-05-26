import type { HistoriqueEvent } from "../../content/historique";

/** Bold optional date prefix, or text before first colon. */
export function HistoriqueEventItem({ event }: { event: HistoriqueEvent }) {
  if (event.title) {
    return (
      <span className="flex flex-col gap-1">
        <span>
          {event.date ? <span className="font-semibold text-foreground">{event.date}</span> : null}
          {event.date ? " - " : null}
          <span className="font-semibold text-foreground">{event.title}</span>
        </span>
        <span>{event.text}</span>
      </span>
    );
  }

  if (event.date) {
    return (
      <>
        <span className="font-semibold text-foreground">{event.date}</span>
        {`: ${event.text}`}
      </>
    );
  }

  const match = event.text.match(/^(.+?:)\s*/);
  if (!match) {
    return <span className="text-foreground">{event.text}</span>;
  }

  const prefix = match[1];
  const rest = event.text.slice(match[0].length);

  return (
    <>
      <span className="font-semibold text-foreground">{prefix}</span>
      {rest ? ` ${rest}` : null}
    </>
  );
}
