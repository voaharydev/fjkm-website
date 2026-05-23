import { MonthCalendar } from "./month-calendar";

export default function Calendrier() {
  return (
    <main className="mx-auto min-h-[calc(100svh-80px)] w-[min(1120px,calc(100%_-_32px))] py-12 max-[700px]:py-8">
      <section className="mb-8 flex flex-col gap-4">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          Calendrier
        </p>
        <h1 className="max-w-[680px] text-[clamp(36px,5vw,64px)] font-extrabold leading-none text-[var(--foreground)]">
          Calendrier
        </h1>
        <p className="max-w-xl text-base leading-7 text-[var(--muted)]">
          Aperçu des activités et rendez-vous à venir.
        </p>
      </section>
      <MonthCalendar />
    </main>
  );
}
