const image = "/images/background.jpg";

export function AccueilPresentation() {
  return (
    <section
      className="relative isolate mb-8 min-h-[560px] overflow-hidden rounded-lg shadow-xl bg-fixed text-white max-[700px]:mb-6 max-[700px]:min-h-[460px] bg-[length:60%] bg-[position:center_15%] max-[700px]:bg-[length:100%] max-[700px]:bg-[position:center_30%]"
      aria-label="Pejy fandraisana"
      style={{
        backgroundImage: `url(${image})`,
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 to-transparent" />

      <div className="relative z-10 flex min-h-[420px] max-w-[760px] flex-col justify-end gap-5 p-10 max-[700px]:min-h-[360px] max-[700px]:p-6">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-white/75">FJKM KEBEKA</p>
        <h1 className="text-[clamp(36px,5vw,64px)] font-extrabold leading-none text-white">
          Pejy fandraisana
        </h1>
        <p className="max-w-[560px] text-lg leading-7 text-white/85 max-[700px]:text-base">
          Tongasoa eto amin&apos;ny tranokalan&apos;ny Fiangonana FJKM Kebeka - Kanada.
        </p>
      </div>
    </section>
  );
}
