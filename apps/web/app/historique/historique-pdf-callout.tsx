import Link from "next/link";
import { historiquePdf } from "../../content/historique";

const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]";

function PdfIcon() {
  return (
    <svg
      className="size-8 shrink-0 text-[var(--primary)]"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M10 13h4M10 17h4M10 9h1" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      className="size-4 shrink-0"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

export function HistoriquePdfCallout() {
  return (
    <aside
      lang="mg"
      className="mb-10 max-w-3xl rounded-xl border border-[var(--border)] border-l-4 border-l-[var(--primary)] bg-[var(--surface)] p-6 max-[700px]:mb-8 max-[700px]:max-w-none max-[700px]:p-4"
      aria-labelledby="historique-pdf-title"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
        <PdfIcon />
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--primary)]">
                {historiquePdf.eyebrow}
              </p>
              <span className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--foreground)]">
                PDF
              </span>
              <span className="text-xs text-[var(--muted)]">
                ~{historiquePdf.fileSize}
              </span>
            </div>
            <h2
              id="historique-pdf-title"
              className="text-xl font-bold text-[var(--foreground)] max-[700px]:text-lg"
            >
              {historiquePdf.title}
            </h2>
            <p className="text-sm text-[var(--muted)]">
              {historiquePdf.documentTitle}
            </p>
          </div>

          <p className="hyphens-auto break-words text-justify text-base leading-7 text-[var(--foreground)] [overflow-wrap:anywhere]">
            {historiquePdf.description}
          </p>

          <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={historiquePdf.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${historiquePdf.openLabel} — ${historiquePdf.documentTitle} (${historiquePdf.fileSize})`}
              className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-2.5 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90 ${focusClass}`}
            >
              {historiquePdf.openLabel}
              <ExternalLinkIcon />
            </Link>
            <Link
              href={historiquePdf.href}
              download={historiquePdf.fileName}
              aria-label={`${historiquePdf.downloadLabel} — ${historiquePdf.documentTitle} (${historiquePdf.fileSize})`}
              className={`inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--background)] px-5 py-2.5 text-center text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] ${focusClass}`}
            >
              {historiquePdf.downloadLabel}
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
