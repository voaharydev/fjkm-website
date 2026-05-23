import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ssaPage } from "../../../content/sampana-sekoly-alahady";

export const metadata: Metadata = {
  title: "Sekoly Alahady (SSA) | FJKM Quebec",
  description:
    "École du dimanche / Sekoly Alahady — branche éducative chrétienne de la FJKM Québec depuis 2012.",
};

const proseBody =
  "hyphens-auto break-words text-justify [overflow-wrap:anywhere] text-base leading-7 text-[var(--foreground)] max-[700px]:text-[15px] max-[700px]:leading-[1.65]";

const sectionTitle =
  "text-xl font-extrabold text-[var(--foreground)] border-b border-[var(--border)] pb-3";

function BilingualColumn({
  lang,
  label,
  children,
}: {
  lang: "fr" | "mg";
  label: string;
  children: ReactNode;
}) {
  return (
    <div lang={lang} className="grid gap-3">
      <p className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--muted)]">{label}</p>
      {children}
    </div>
  );
}

export default function SekolyAlahadyPage() {
  return (
    <main className="mx-auto min-h-[calc(100svh-80px)] w-[min(1120px,calc(100%_-_32px))] py-12 max-[700px]:py-8">
      <nav className="mb-6 text-sm font-medium text-[var(--muted)]" aria-label="Fil d'Ariane">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link
              href="/branches"
              className="transition-colors hover:text-[var(--primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
            >
              Sampana
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-[var(--foreground)]" aria-current="page">
            {ssaPage.code}
          </li>
        </ol>
      </nav>

      <header className="mb-10 max-w-3xl max-[700px]:mb-8">
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          {ssaPage.eyebrow}
        </p>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="grid size-14 place-items-center rounded-lg bg-[var(--primary)] text-base font-black text-[var(--primary-foreground)]">
            {ssaPage.code}
          </span>
          <span className="rounded-md bg-[var(--secondary)] px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-[var(--secondary-foreground)]">
            {ssaPage.fullName}
          </span>
        </div>
        <h1 className="text-[clamp(32px,5vw,56px)] font-extrabold leading-tight text-[var(--foreground)]">
          {ssaPage.title}
        </h1>
        <p className="mt-3 text-base text-[var(--muted)]">
          {ssaPage.subtitle.fr} · {ssaPage.subtitle.mg}
        </p>
      </header>

      <div className="grid max-w-4xl gap-10 pb-16 max-[700px]:max-w-none max-[700px]:pb-10">
        <section className="grid gap-6">
          <h2 className={sectionTitle}>Verset / Adin&apos;ny teny</h2>
          <div className="grid gap-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 md:grid-cols-2 md:gap-8">
            <BilingualColumn lang="fr" label="Français">
              <blockquote className="border-l-4 border-[var(--primary)] pl-4">
                <p className={`${proseBody} italic`}>&laquo; {ssaPage.verse.text.fr} &raquo;</p>
                <footer className="mt-2 text-sm font-semibold text-[var(--muted)]">
                  {ssaPage.verse.reference.fr}
                </footer>
              </blockquote>
            </BilingualColumn>
            <BilingualColumn lang="mg" label="Malagasy">
              <blockquote className="border-l-4 border-[var(--primary)] pl-4">
                <p className={`${proseBody} italic`}>&laquo; {ssaPage.verse.text.mg} &raquo;</p>
                <footer className="mt-2 text-sm font-semibold text-[var(--muted)]">
                  {ssaPage.verse.reference.mg}
                </footer>
              </blockquote>
            </BilingualColumn>
          </div>
        </section>

        <section className="grid gap-6">
          <h2 className={sectionTitle}>
            {ssaPage.about.title.fr} / {ssaPage.about.title.mg}
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <BilingualColumn lang="fr" label="Français">
              <p className={proseBody}>{ssaPage.about.fr}</p>
            </BilingualColumn>
            <BilingualColumn lang="mg" label="Malagasy">
              <p className={proseBody}>{ssaPage.about.mg}</p>
            </BilingualColumn>
          </div>
        </section>

        <section className="grid gap-6">
          <h2 className={sectionTitle}>
            {ssaPage.teaching.title.fr} / {ssaPage.teaching.title.mg}
          </h2>
          <ul className="grid gap-4">
            {ssaPage.teaching.items.map((item, index) => (
              <li
                key={index}
                className="grid gap-4 rounded-lg border border-[var(--border)] p-5 md:grid-cols-2"
              >
                <p className={proseBody} lang="fr">
                  {item.fr}
                </p>
                <p className={proseBody} lang="mg">
                  {item.mg}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-6">
          <h2 className={sectionTitle}>
            {ssaPage.members.title.fr} / {ssaPage.members.title.mg}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ssaPage.members.stats.map((stat) => (
              <li
                key={stat.labelFr}
                className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 text-center shadow-sm"
              >
                <p className="text-3xl font-extrabold text-[var(--primary)]">{stat.value}</p>
                <p className="mt-1 text-sm font-semibold text-[var(--foreground)]" lang="fr">
                  {stat.labelFr}
                </p>
                <p className="text-xs text-[var(--muted)]" lang="mg">
                  {stat.labelMg}
                </p>
              </li>
            ))}
          </ul>

          <div className="grid gap-4">
            <h3 className="text-lg font-bold text-[var(--foreground)]">
              {ssaPage.members.classesTitle.fr} / {ssaPage.members.classesTitle.mg}
            </h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {ssaPage.members.classLevels.map((level) => (
                <li
                  key={level.code}
                  className="flex items-baseline gap-3 rounded-md border border-[var(--border)] px-4 py-3"
                >
                  <span className="text-sm font-black text-[var(--primary)]">{level.code}</span>
                  <span className="text-sm text-[var(--foreground)]" lang="fr">
                    {level.ageFr}
                  </span>
                  <span className="text-sm text-[var(--muted)]" lang="mg">
                    ({level.ageMg})
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className={`${proseBody} text-center text-[var(--muted)]`}>
            <span lang="fr">{ssaPage.members.parentsNote.fr}</span>
            {" · "}
            <span lang="mg">{ssaPage.members.parentsNote.mg}</span>
          </p>
        </section>

        <section className="grid gap-6">
          <h2 className={sectionTitle}>
            {ssaPage.mission.title.fr} / {ssaPage.mission.title.mg}
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <BilingualColumn lang="fr" label="Français">
              <p className={proseBody}>{ssaPage.mission.fr}</p>
            </BilingualColumn>
            <BilingualColumn lang="mg" label="Malagasy">
              <p className={proseBody}>{ssaPage.mission.mg}</p>
            </BilingualColumn>
          </div>
        </section>

        <section className="grid gap-4 rounded-lg border border-[var(--primary)] bg-[var(--surface)] p-6">
          <h2 className={sectionTitle}>
            {ssaPage.contact.title.fr} / {ssaPage.contact.title.mg}
          </h2>
          <p className="text-base">
            <span aria-hidden="true">📧 </span>
            <a
              href={`mailto:${ssaPage.contact.email}`}
              className="font-semibold text-[var(--primary)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
            >
              {ssaPage.contact.email}
            </a>
          </p>
          <p className={proseBody} lang="fr">
            <span aria-hidden="true">💰 </span>
            {ssaPage.contact.interac.fr}
          </p>
          <p className={proseBody} lang="mg">
            <span aria-hidden="true">💰 </span>
            {ssaPage.contact.interac.mg}
          </p>
        </section>

        <p>
          <Link
            href="/branches"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            ← Miverina any amin&apos;ny lisitry ny sampana
          </Link>
        </p>
      </div>
    </main>
  );
}
