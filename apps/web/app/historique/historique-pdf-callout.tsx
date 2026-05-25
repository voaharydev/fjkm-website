import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";

const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]";

const pdfHref = "/documents/historique-fjkm-quebec-v13.pdf";
const pdfFileName = "historique-fjkm-quebec-v13.pdf";
const pdfFileSize = "11 Mo";
const pdfDocumentTitle = "Fanolorana FJKM Québec — Tantaran'ny Fiangonana";

export function HistoriquePdfCallout() {
  return (
    <header
      lang="mg"
      className="flex max-w-[860px] flex-col gap-5"
      aria-labelledby="historique-pdf-title"
    >
      <div className="flex flex-col gap-4">
        <h1
          id="historique-pdf-title"
          className="text-[clamp(44px,9vw,72px)] font-black leading-[0.98] text-foreground"
        >
          Tantaran&apos;ny fiangonana
        </h1>
        <p className="hyphens-auto break-words text-justify text-[15px] leading-7 text-foreground [overflow-wrap:anywhere] sm:text-base sm:leading-8">
          Ny tantara eto ambany dia famintinana fotsiny. Ny rakitra PDF manontolo misy ny fanolorana
          feno momba ny FJKM Québec dia azo jerena na alaina eto.
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Link
          href={pdfHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Sokafana ny PDF - ${pdfDocumentTitle} (${pdfFileSize})`}
          className={`animated-border-button bg-[var(--foreground)] text-[var(--background)] ${focusClass}`}
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          Sokafana ny PDF
        </Link>
        <Link
          href={pdfHref}
          download={pdfFileName}
          aria-label={`Halaina - ${pdfDocumentTitle} (${pdfFileSize})`}
          className={`animated-border-button bg-[var(--background)] text-foreground ${focusClass}`}
        >
          <Download className="size-4" aria-hidden="true" />
          Halaina
        </Link>
      </div>
    </header>
  );
}
