import { historiqueToc } from "../../content/historique";

const tocLinkClass =
  "inline-flex border border-[color-mix(in_srgb,var(--border)_62%,transparent)] bg-[var(--background)] px-3.5 py-1.5 text-sm font-semibold text-foreground transition-colors hover:border-[var(--primary)] hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]";

export function HistoriqueToc() {
  return (
    <nav aria-label="Sommaire des périodes" className="mb-10 max-[700px]:mb-8">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Sommaire</p>
      <ul className="-mx-1 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin] max-[700px]:flex-nowrap md:flex-wrap">
        {historiqueToc.map((entry) => (
          <li key={entry.id} className="shrink-0">
            <a href={`#${entry.id}`} className={tocLinkClass}>
              {entry.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
