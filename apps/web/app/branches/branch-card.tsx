import Image from "next/image";
import Link from "next/link";

export type BranchItem = {
  code: string;
  name: string;
  shortName: string;
  href?: string;
  image?: string;
  imageAlt?: string;
};

const cardClassName =
  "flex min-h-52 flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm transition-colors hover:border-[var(--primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]";

export function BranchCard({ code, name, shortName, href, image, imageAlt }: BranchItem) {
  const content = (
    <>
      <div className="flex h-32 shrink-0 items-center justify-center">
        {image ? (
          <div className="relative h-full w-full max-w-[200px]">
            <Image
              src={image}
              alt={imageAlt ?? name}
              fill
              className="object-contain"
              sizes="200px"
            />
          </div>
        ) : (
          <span className="grid size-12 place-items-center rounded-md bg-[var(--primary)] text-sm font-black text-[var(--primary-foreground)]">
            {code}
          </span>
        )}
      </div>

      <span className="w-fit rounded-md bg-[var(--secondary)] px-2.5 py-1 text-xs font-bold uppercase tracking-[0.08em] text-[var(--secondary-foreground)]">
        {shortName}
      </span>

      <h3 className="text-xl font-bold leading-snug text-[var(--card-foreground)]">{name}</h3>

      {href ? (
        <p className="mt-auto text-sm font-semibold text-[var(--primary)]">Hamaky ny pejy →</p>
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
