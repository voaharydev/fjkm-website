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
  "home-card group grid grid-cols-[84px_minmax(0,1fr)_auto] items-center gap-5 border-b border-r border-border bg-[var(--background)] px-5 py-6 transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] sm:grid-cols-[104px_minmax(0,1fr)_auto] sm:px-7 sm:py-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]";

export function BranchCard({ code, name, shortName, href, image, imageAlt }: BranchItem) {
  const content = (
    <>
      <div className="grid size-20 shrink-0 place-items-center overflow-hidden sm:size-24">
        {image ? (
          <div className="relative size-[72px] sm:size-20">
            <Image
              src={image}
              alt={imageAlt ?? name}
              fill
              className="object-contain"
              sizes="(min-width: 640px) 80px, 72px"
            />
          </div>
        ) : (
          <span className="text-2xl font-black text-foreground sm:text-3xl">{code}</span>
        )}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-black uppercase tracking-[0.12em] text-muted">{shortName}</p>
        <h3 className="item-title mt-1.5 text-foreground">{name}</h3>
      </div>

      {href ? (
        <span className="grid size-10 place-items-center text-muted transition-colors group-hover:text-foreground">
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
