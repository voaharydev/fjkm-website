export default function Home() {
  return (
    <main className="mx-auto min-h-[calc(100svh-80px)] w-[min(1120px,calc(100%_-_32px))] py-16 max-[700px]:py-10">
      <section className="flex flex-col gap-4 py-16 max-[700px]:py-10">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          Page d&apos;accueil
        </p>
        <h1 className="max-w-[680px] text-[clamp(36px,5vw,64px)] font-extrabold leading-none text-[var(--foreground)]">
          Page d&apos;accueil
        </h1>
        <p className="max-w-xl text-base leading-7 text-[var(--muted)]">Contenu à venir.</p>
      </section>
    </main>
  );
}
