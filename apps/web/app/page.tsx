import Image from "next/image";

export default function Home() {
  return (
    <main className="mx-auto min-h-[calc(100svh-80px)] w-[min(1120px,calc(100%_-_32px))] py-16 max-[700px]:py-10">
      <section className="flex flex-col gap-4 py-16 max-[700px]:py-10">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          PEJY FANDRAISANA
        </p>
        <h1 className="max-w-[680px] text-[clamp(36px,5vw,64px)] font-extrabold leading-none text-[var(--foreground)]">
          Pejy fandraisana
        </h1>
      </section>

      <section className="flex flex-col gap-8 py-12 max-[700px]:py-8 border-t border-[var(--muted)] pt-12">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
            FANOMPOAM-PIVAVAHANA MANARAKA
          </p>
          <div className="flex flex-col gap-1">
            <p className="text-xs uppercase tracking-[0.08em] text-[var(--foreground)] opacity-60">
              Lohahevitra ny volana
            </p>
            <p className="text-2xl md:text-3xl font-bold text-[var(--foreground)]">
              May 2026: MIASA AO AMIN&apos;NY MINO NY FANAHY MASINA
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:items-start md:gap-12">
          {/* Date */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-[var(--muted)] opacity-30 rounded-full"></div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--foreground)] opacity-60">
                Daty
              </p>
            </div>
            <p className="text-lg font-bold text-[var(--foreground)]">Alahady 24 may 2026</p>
          </div>

          {/* Time */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-[var(--muted)] opacity-30 rounded-full"></div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--foreground)] opacity-60">
                Ora
              </p>
            </div>
            <p className="text-lg font-bold text-[var(--foreground)]">10:00 AM</p>
            <p className="text-sm text-[var(--foreground)] opacity-70">Ora Kebeka</p>
          </div>

          {/* Location */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-[var(--muted)] opacity-30 rounded-full"></div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--foreground)] opacity-60">
                Toerana
              </p>
            </div>
            <p className="text-lg font-bold text-[var(--foreground)]">Église De Saint-Etienne</p>
            <p className="text-sm text-[var(--foreground)] opacity-70">
              4105 Route des rivières, Lévis, QC G6J 1J3
            </p>
            <p className="text-sm text-[var(--foreground)] opacity-70">Kebeka, KANADA</p>
          </div>
        </div>
      </section>

      <section className="flex flex-col md:flex-row gap-8 py-12 max-[700px]:py-8">
        {/* Photo du Pasteur */}
        <div className="flex-shrink-0 md:w-1/3">
          <Image
            src="/images/pasteur.png"
            alt="Pasteur Rakotondrabe Andrianahardjdaona Ndrianja"
            width={300}
            height={400}
            className="rounded-lg shadow-lg object-cover"
            priority
          />
          <p className="mt-4 text-sm font-semibold text-[var(--foreground)]">
            RAKOTONDRABE ANDRIANAHARIJAONA Ndrianja
          </p>
          <p className="text-xs text-[var(--muted)]">Ny Mpitandrina</p>
        </div>

        {/* Contenu du message */}
        <div className="flex-1 text-base leading-8 text-[var(--foreground)] space-y-4">
          <p className="italic font-semibold">Ry Havana,</p>

          <p>
            &ldquo;Fiadanana anie ho anao, ary fiadanana ho amin&apos;ny ankohonanao, ary fiadanana
            ho amin&apos;izay anananao rehetra&rdquo;. (I Sam 25.6 b); izany no firariantsoa
            tonononay aminao izay mitsidika ity tranokalan&apos;ny Fiangonana FJKM Kebeka – KANADA.
          </p>

          <p>
            Araka ny baikon&apos;i Jesoa Kristy dia ny hitory ny Filazantsara amin&apos;ny olona
            rehetra sy ny olona manontolo maneran-tany no tanjona mba hahatonga an&apos;izao tontolo
            izao handray ny famonjena.
          </p>

          <p>
            Natao izao tranokala izao noho izany, ho fampaherezana, ho fampianarana, ho fanitsiana
            izay diso.
          </p>

          <p>
            Izany ezaka izany dia manomboka eto Kebeka manerana an&apos;i KANADA, ary hatrany
            amin&apos;ny faran&apos;ny tany mihintsy, ka ho tena Filazantsara, manova ny tantara
            tokoa no ho hita sy ho tsapa ary hiainan&apos;ny isambatan&apos;olona.
          </p>

          <p>Mazotoa manaraka ny tranokalantsika Tompoko.</p>

          <p className="italic font-semibold">
            &ldquo;Miorena tsara, aza miova&rdquo; I Kor 15. 58
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-6 py-12 max-[700px]:py-8 border-t border-[var(--muted)] pt-12">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
          HETSIKA HO AVY
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-4 p-6 border border-[var(--muted)] border-opacity-30 rounded-lg hover:border-opacity-60 transition-colors">
            <div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--muted)]">Lohateny</p>
              <p className="text-lg font-bold text-[var(--foreground)]">Androm-bavaka</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--muted)]">Daty</p>
              <p className="text-sm text-[var(--foreground)]">Zoma, 30 Mey 2026</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--muted)]">Sampana</p>
              <p className="text-sm text-[var(--foreground)]">FJKM Kebeka - Fototra</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--muted)]">Toerana</p>
              <p className="text-sm text-[var(--foreground)]">Fiangonana FJKM Kebeka</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 p-6 border border-[var(--muted)] border-opacity-30 rounded-lg hover:border-opacity-60 transition-colors">
            <div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--muted)]">Lohateny</p>
              <p className="text-lg font-bold text-[var(--foreground)]">Fivoriana</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--muted)]">Daty</p>
              <p className="text-sm text-[var(--foreground)]">Sabotsy, 6 Jona 2026</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--muted)]">Sampana</p>
              <p className="text-sm text-[var(--foreground)]">Sampana Rehetra</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.08em] text-[var(--muted)]">Toerana</p>
              <p className="text-sm text-[var(--foreground)]">Salle paroissiale</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
