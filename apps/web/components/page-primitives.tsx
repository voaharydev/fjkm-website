import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function PageShell({ className, ...props }: ComponentPropsWithoutRef<"main">) {
  return (
    <main
      className={cn(
        "min-h-[calc(100svh-var(--site-header-height))] bg-[var(--background)] text-foreground dark:bg-[radial-gradient(circle_at_14%_8%,color-mix(in_srgb,var(--primary)_8%,transparent),transparent_28rem)] [@media(prefers-color-scheme:dark)]:bg-[radial-gradient(circle_at_14%_8%,color-mix(in_srgb,var(--primary)_8%,transparent),transparent_28rem)]",
        className
      )}
      {...props}
    />
  );
}

type HomeSectionProps = ComponentPropsWithoutRef<"section"> & {
  tone?: "background" | "soft" | "tint";
  withDarkTexture?: boolean;
};

export function HomeSection({
  className,
  tone = "background",
  withDarkTexture = true,
  ...props
}: HomeSectionProps) {
  const toneClass = {
    background: "bg-[var(--background)]",
    soft: "bg-[var(--section-soft)]",
    tint: "bg-[var(--section-tint)]",
  }[tone];

  return (
    <section
      className={cn(
        "relative isolate border-t border-dotted border-[color-mix(in_srgb,var(--border)_78%,transparent)] first:border-t-0",
        toneClass,
        withDarkTexture &&
          "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-none before:opacity-40 dark:before:bg-[linear-gradient(120deg,color-mix(in_srgb,var(--foreground)_3%,transparent),transparent_34%),radial-gradient(circle_at_86%_18%,color-mix(in_srgb,var(--foreground)_4%,transparent),transparent_24rem)] [@media(prefers-color-scheme:dark)]:before:bg-[linear-gradient(120deg,color-mix(in_srgb,var(--foreground)_3%,transparent),transparent_34%),radial-gradient(circle_at_86%_18%,color-mix(in_srgb,var(--foreground)_4%,transparent),transparent_24rem)]",
        className
      )}
      {...props}
    />
  );
}

export function Eyebrow({
  className,
  as: Component = "p",
  ...props
}: ComponentPropsWithoutRef<"p"> & { as?: "p" | "h3" }) {
  return (
    <Component
      className={cn(
        "font-display text-xs font-bold uppercase leading-4 tracking-[0.18em]",
        className
      )}
      {...props}
    />
  );
}

export function PageTitle({
  className,
  compact = false,
  ...props
}: ComponentPropsWithoutRef<"h1"> & { compact?: boolean }) {
  return (
    <h1
      className={cn(
        "font-display font-bold leading-[0.96] tracking-normal",
        compact
          ? "text-[clamp(1.875rem,8vw,2.25rem)] sm:text-[clamp(2.25rem,8vw,4.75rem)]"
          : "text-[clamp(2.25rem,8vw,4.75rem)]",
        className
      )}
      {...props}
    />
  );
}

export function SectionHeading({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col gap-[clamp(0.625rem,1.5vw,1rem)] max-[700px]:gap-2.5",
        className
      )}
      {...props}
    />
  );
}

export function SectionKicker({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      className={cn(
        "text-[clamp(1rem,2vw,1.25rem)] font-normal leading-[1.35] tracking-normal text-foreground",
        className
      )}
      {...props}
    />
  );
}

export function SectionTitle({ className, ...props }: ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      className={cn(
        "font-display text-[clamp(1.875rem,4.5vw,3.25rem)] font-semibold leading-[1.08] tracking-normal max-[700px]:text-[clamp(1.875rem,9vw,2.625rem)]",
        className
      )}
      {...props}
    />
  );
}

export function SubsectionTitle({
  className,
  as: Component = "h2",
  ...props
}: ComponentPropsWithoutRef<"h2"> & { as?: "h2" | "h3" }) {
  return (
    <Component
      className={cn(
        "font-display text-[clamp(1.625rem,3.5vw,2.375rem)] font-semibold leading-[1.12] tracking-normal max-[700px]:text-[clamp(1.625rem,7vw,2.125rem)] max-[700px]:leading-[1.08]",
        className
      )}
      {...props}
    />
  );
}

export function ItemTitle({ className, ...props }: ComponentPropsWithoutRef<"h3">) {
  return (
    <h3
      className={cn(
        "font-display text-[clamp(1.25rem,3vw,1.5rem)] font-bold leading-[1.2] tracking-normal",
        className
      )}
      {...props}
    />
  );
}

export function BodyCopy({
  className,
  size = "base",
  ...props
}: ComponentPropsWithoutRef<"p"> & { size?: "sm" | "base" | "lg" }) {
  const sizeClass = {
    sm: "text-[0.9375rem] leading-[1.75]",
    base: "text-base leading-[1.75] max-[700px]:text-[0.9375rem] max-[700px]:leading-[1.65]",
    lg: "text-[clamp(1rem,2vw,1.125rem)] leading-[1.75]",
  }[size];

  return <p className={cn(sizeClass, className)} {...props} />;
}
