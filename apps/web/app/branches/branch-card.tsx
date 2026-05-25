import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type BranchItem = {
  code: string;
  name: string;
  shortName: string;
  href?: string;
  image?: string;
  imageAlt?: string;
};

const cardClassName =
  "home-card group grid grid-cols-[68px_minmax(0,1fr)_auto] items-center gap-4 border-b border-r border-border bg-[var(--background)] px-4 py-4 transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] sm:px-5 sm:py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]";

export function BranchCard({ code, name, shortName, href, image, imageAlt }: BranchItem) {
  const content = (
    <>
      <div className="grid size-16 shrink-0 place-items-center overflow-hidden">
        {image ? (
          <div className="relative size-14">
            <Image
              src={image}
              alt={imageAlt ?? name}
              fill
              className="object-contain"
              sizes="56px"
            />
          </div>
        ) : (
          <span className="text-xl font-black text-foreground">{code}</span>
        )}
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-black uppercase tracking-[0.12em] text-muted">{shortName}</p>
        <h3 className="mt-1 text-base font-black leading-snug text-foreground sm:text-lg">
          {name}
        </h3>
      </div>

      {href ? (
        <span className="grid size-8 place-items-center text-muted transition-colors group-hover:text-foreground">
          <span className="sr-only">Hamaky ny pejy {shortName}</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link className={cardClassName} href={href}>
        {content}
      </Link>
    );
  }

  return <article className={cardClassName}>{content}</article>;
}
