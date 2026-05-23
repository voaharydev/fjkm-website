export default function Home() {
  return (
    <main className="mx-auto min-h-[calc(100svh-80px)] w-[min(1120px,calc(100%-40px))] py-[72px] max-[700px]:min-h-[calc(100svh-132px)] max-[700px]:w-[min(100%-32px,1120px)] max-[700px]:py-10">
      <section className="flex flex-col gap-[18px] py-[72px] max-[700px]:py-10">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          Page d&apos;accueil
        </p>
        <h1 className="max-w-[760px] text-[clamp(44px,7vw,88px)] font-extrabold leading-[0.95] text-[var(--foreground)] max-[700px]:text-[44px]">
          Page d&apos;accueil
        </h1>
        <p className="max-w-xl text-lg leading-[1.6] text-[var(--muted)]">Contenu à venir.</p>
      </section>
    </main>
  );
}
