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
  "home-card group relative grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 border-b border-r border-border bg-[var(--background)] px-4 py-5 transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] sm:grid-cols-[88px_minmax(0,1fr)_auto] sm:gap-5 sm:px-6 sm:py-6 lg:grid-cols-[96px_minmax(0,1fr)_auto] lg:px-7 lg:py-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]";

export function BranchCard({ code, name, shortName, href, image, imageAlt }: BranchItem) {
  const content = (
    <>
      <div className="grid size-16 shrink-0 place-items-center overflow-hidden sm:size-20 lg:size-24">
        {image ? (
          <div className="relative size-14 sm:size-[72px] lg:size-20">
            <Image
              src={image}
              alt={imageAlt ?? name}
              fill
              className="object-contain"
              sizes="(min-width: 1024px) 80px, (min-width: 640px) 72px, 56px"
            />
          </div>
        ) : (
          <span className="text-xl font-bold text-foreground sm:text-2xl lg:text-3xl">{code}</span>
        )}
      </div>

      <div className="min-w-0 pr-10 sm:pr-0">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{shortName}</p>
        <h3 className="item-title mt-1.5 break-words text-foreground">{name}</h3>
      </div>

      {href ? (
        <span className="absolute right-4 top-5 grid size-8 place-items-center text-muted transition-colors group-hover:text-foreground sm:static sm:size-10">
          <span className="sr-only">Hamaky ny pejy {shortName}</span>
          <ArrowRight className="size-5" aria-hidden="true" />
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
