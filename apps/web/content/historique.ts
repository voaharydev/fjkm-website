export type HistoriqueEvent = {
  date?: string;
  title?: string;
  text: string;
};

export type HistoriqueYear = {
  year: string;
  events: HistoriqueEvent[];
};

export type HistoriqueTocEntry = {
  id: string;
  label: string;
};

export const historiqueSectionId = (year: string) => `taona-${year}`;

export const historiqueHero = {
  eyebrow: "Tantaran'ny FJKM Québec",
  subtitle: "Vanin'andro manomboka tamin'ny 2007 ka hatramin'ny 2013.",
};

export const historiqueToc: HistoriqueTocEntry[] = [
  { id: historiqueSectionId("2007"), label: "2007" },
  { id: historiqueSectionId("2010"), label: "2010" },
  { id: historiqueSectionId("2011"), label: "2011" },
  { id: historiqueSectionId("2012"), label: "2012" },
  { id: historiqueSectionId("2013"), label: "2013" },
];

export const historiqueIntro =
  "Mikasika ny tantaran'ny Fiangonana dia ireto misy vanin'andro vitsivitsy :";

export const historiqueYears: HistoriqueYear[] = [
  {
    year: "2007",
    events: [
      {
        date: "2007",
        title: "Vondrombavaka voalohany",
        text: "Ny taona 2007 dia nisy fianakaviana FJKM vitsivitsy teto Québec nanana hetaheta mba hivavaka sy hidera an'Andriamanitra @ teny Malagasy. Vondrombavaka na karazana cellule de prière no natao nanombohana izany.",
      },
    ],
  },
  {
    year: "2010",
    events: [
      {
        date: "27 Jona 2010",
        title: "Fotoam-pivavahana protestanta voalohany",
        text: "Ny Alahady 27 Jona 2010 no fotoana voalohany nanaovana fotoam-pivavahana protestanta teto Québec. Mbola tsy nanaraka ny litorjia FJKM tamin'izany fa nampiasa fotsiny ny fihirana FFPM sy ny baiboly protestanta.",
      },
      {
        date: "29 Aogositra 2010",
        title: "Nanombohana nitondràna ny anarana FPMK",
        text: "Ny Alahady 29 Aogositra 2010 no nanombohana nitondràna ny anarana fiaraha-mivavaka FPMK.",
      },
      {
        date: "9 - 10 Oktobra 2010",
        title: "Tafika Masina voalohany",
        text: "Tonga nanosika sy nampahery ny fijoroan'ny FPMK ny fiangonana FPMC ao Montréal ny 9 sy 10 Oktobra 2010. Teo no nanombohan'ny isan-kerintaona na koa Tafika Masina fifampaherezana teo @ mpiara-mivavaka aty Amerika Avaratra izay naseho hatrany amin'ny alalan'ny Gala évangélique na Rindran-kira ara-pilazantsara isaky ny action de grâce volana Oktobra.",
      },
      {
        date: "11 Septambra 2010",
        title: "Nitsangana ny Chorale FPMK",
        text: "Ho fanomanana io fahatongavan'i Montréal teto Québec io dia nitsangana ny Chorale FPMK nanomboka ny 11 Septambra 2010.",
      },
    ],
  },
  {
    year: "2011",
    events: [
      {
        date: "8 - 9 Oktobra 2011",
        title: "Isankerin-taona andiany faharoa",
        text: "Ny 8 sy 9 Oktobra 2011 ny isankerin-taona andiany faharoa teto Québec ihany ary tonga nandray anjara sy nanotrona ny fiaraha-mivavaka protestanta avy any Ottawa izay nanomboka nivondrona niara-nivavaka ihany koa ary nitondra ny anarana FPMO na Fiangonana Protestanta Malagasy eto Ottawa.",
      },
      {
        date: "Desambra 2011",
        title: "Fidirana ho fiangonana FJKM",
        text: "Ny volana Desambra 2011 dia nanontaniana ny mpiara-mivavaka ny amin'ny hirosoana amin'ny fidirana ho fiangonana FJKM. Mpandray ny fanasan'ny Tompo 25 no namaly sy nanaiky avy hatrany ary nahatratra teo amin'ny olona 55 miaraka amin'ny fianakaviany avy.",
      },
    ],
  },
  {
    year: "2012",
    events: [
      {
        date: "2012",
        title: "Fiaraha-mivavaka isam-bolana",
        text: "Ny taona 2012 dia natao indray mandeha isam-bolana ny fiaraha-mivavaka raha isaky ny 2 volana izany teo aloha. Notapahina fa isaky ny alahady voalohany no natao, izany mba tsy hifanitsahan'ny fiaraha-mivavaka FPMC Montréal sy ny FPMK Québec ary ny FPMO Ottawa.",
      },
      {
        date: "6 - 7 Oktobra 2012",
        title: "Isankerin-taona andiany fahatelo",
        text: "Ho fanohanana sy ho fampaherezana ny FPMO dia natao tany Ottawa ny isankerin-taona andiany fahatelo ny 6 sy 7 Oktobra 2012 ka tonga tany an-toerana ny FPMK Québec sy ny FPMC Montréal.",
      },
      {
        date: "Oktobra 2012",
        title: "Komitin'ny fitokanana",
        text: "Ny volana Oktobra 2012 no natsangana ny Komitin'ny fitokanana ny fiagonana. Izy ireo no namaritra sy namolavola ary nandamina ny fandaharam-potoana rehetra. Tapaka fa ny 12 sy 13 Oktobra 2013 no hatao ny fitokanana sy fametrahana amin'ny fomba ofisialy ny Fiangonana FJKM Québec.",
      },
      {
        date: "Oktobra 2012",
        title: "Sekoly Alahady",
        text: "Ny volana Oktobra 2012 ihany koa no nanombohana nanaovana Sekoly Alahady teo anivon'nyfiangonana.",
      },
      {
        date: "Novambra 2012",
        title: "Asa sy fampaherezana Mpiandry",
        text: "Ny volana novambra 2012 ny asa sy fampaherezana voalohany tanterahin'ireo Mpiandry ary atao isaky ny 3 volana eo.",
      },
    ],
  },
  {
    year: "2013",
    events: [
      {
        date: "Mars 2013",
        title: "Teny faneva",
        text: 'Volana Mars 2013, nivoaka ny teny faneva "Koa mandehana hianareo, dia ataovy mpianatra ny firenena rehetra" (Matio 28:19a).',
      },
      {
        date: "May 2013",
        title: "Hira faneva",
        text: "Volana May 2013, vita ny hira faneva.",
      },
      {
        date: "Aogositra 2013",
        title: "Logo",
        text: "Volana Aogositra 2013, tafavoaka soa aman-tsara ny logo.",
      },
      {
        date: "Septembre 2013",
        title: "Lettres Patentes",
        text: "Septembre 2013 : Nahazo ny Lettres Patentes avy amin'ny Registraire des Entreprises du Québec ary misoratra ao @ Registre ny anaran'ny fiangonana hoe Église reformée de Madagascar à Québec na ny Fiangona'i Jesoa Kristy eto Madagasikara à Québec.",
      },
      {
        date: "12 Oktobra 2013",
        title: "Isankerin-taona fahaefatra sy Album",
        text: 'Sabotsy 12 Oktobra 2013 : isankerin-taona andiany fahaefatra izay hanaovana ny Gala évangélique sady hamoahana ny Album CD Audio "Mandehana mitoria" an\'ny Chorale ny fiangonana.',
      },
      {
        date: "13 Oktobra 2013",
        title: "Fitokanana ny fiangonana",
        text: "Ary ny 13 Oktobra 2013 ny fitokanana ny fiangonana.",
      },
    ],
  },
];
