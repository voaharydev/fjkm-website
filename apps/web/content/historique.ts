export type HistoriqueEvent = {
  date?: string;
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
  subtitle:
    "Vanin'andro manomboka tamin'ny 2007 ka hatramin'ny ankehitriny.",
};

export const historiqueToc: HistoriqueTocEntry[] = [
  { id: historiqueSectionId("2007"), label: "2007" },
  { id: historiqueSectionId("2010"), label: "2010–2015" },
];

export const historiquePdf = {
  href: "/documents/historique-fjkm-quebec-v13.pdf",
  fileName: "historique-fjkm-quebec-v13.pdf",
  fileSize: "11 Mo",
  eyebrow: "Taratasy ofisialy",
  title: "Tantara feno",
  documentTitle: "Fanolorana FJKM Québec — Tantaran'ny Fiangonana",
  description:
    "Ny tantara eto ambany dia famintinana fotsiny. Ny rakitra PDF manontolo misy ny fanolorana feno momba ny FJKM Québec dia azo jerena na alaina eto.",
  openLabel: "Sokafana ny PDF",
  downloadLabel: "Halaina",
};

export const historiqueIntro =
  "Mikasika ny tantaran'ny Fiangonana dia ireto misy vanin'andro vitsivitsy :";

export const historiqueYears: HistoriqueYear[] = [
  {
    year: "2007",
    events: [
      {
        text: "Fianakaviana FJKM vitsivitsy teto Québec nanana hetaheta hivavaka sy hidera an'Andriamanitra @ teny Malagasy..., vondrombavaka no natao aloha (fa efa nisy email nalefan'i Nirina t@ izany fotoana izany ka nanana eritreritra sy hanao ny fihaonana anaty trano fiangonana). Tsy hilaza anaran'olona akory eto vanimpotoana ity.",
      },
    ],
  },
  {
    year: "2010",
    events: [
      {
        date: "Ny 27 Jona 2010",
        text: "fotoana voalohany nanaovana fotoampivavahana protestanta teto Québec. Hatramin'ny voalohany dia efa nanaraka ny perikopa FJKM.",
      },
      {
        date: "Aogositra 2010",
        text: "nitsangana teto Québec ny FPMK, io no anarana nentin'ny fiangonana mandram-panokana azy ho FJKM",
      },
      {
        date: "Ny 10 Oktobra 2010",
        text: "nitsangana ny chorale, ary nanomboka teo ny isankeritaonan'ny Tafika masina: FPMC-FPMK (Québec 2010), nampian'ny FPMO ny 2011 (Ottawa), izay mbola mitohy mandraka ankehitriny.",
      },
    ],
  },
  {
    year: "2011",
    events: [
      {
        text: "Isaky ny roavolana no nanaovana ny fanompoampivavahana",
      },
      {
        date: "Taona 2011",
        text: "Ny fihaonana nandritry ny taona 2011 dia nifototra tamin'ny fanarahana fampianarana: ny vonjeo ny fianakaviana tamin'ny alalan'ny DVD (Zoky Eddy). Tamin'izany no nitsiry tao am-pon'ny mpikambana ny hetaheta hanangana FJKM eto Québec.",
      },
      {
        date: "Volana …….2011",
        text: "natao ny sondage antsoratra momba ireo izay vonona hanangana ny Fiangonana FJKM, ka mpandray fanasan'ny Tompo 25 no namaly avy hatrany ary nahatratra olona 55 miaraka amin'ny ankizy.",
      },
      {
        date: "Volana desambra 2011",
        text: "taratasy voalohany fangatahana ny fananganan FJKM eto Québec, nalefan'ny komity ho any amin'ny Pastera Charles Prezidà Synoda Paritany 37.",
      },
      {
        date: "Ny 26 dec 2011",
        text: "Nanomboka nanafatra Pasitera FJKM ny fikambanana, hitarika sy hitory ny tenin'Andriamanitra ary hampandray ny fanasan'ny Tompo isaky ny fotoam-pivavahana indray mandeha isaky ny 2 volana.",
      },
    ],
  },
  {
    year: "2012",
    events: [
      {
        text: "Nanomboka teo dia natao indray mandeha isam-bolana ny fanompoampivavahana ary isaky ny roa volana no nanafatra an'i pasitera Perline. Nokendrena ho alahady voalohany io fotoana io mba tsy hifanindriany ihany koa amin'ny FPMC Montréal sy ny FPMO izay tarihin'i Pasitera Perline ihany koa.",
      },
      {
        date: "Volana sy taona ???",
        text: "Natsangana ny Komity ho an'ny fananganana sy Fitokanana ny FJKM Québec.",
      },
      {
        date: "Volana inona ???",
        text: "Nanomboka ny fampianarana sekoly alahady ho an'ny ankizy isaky ny misy fiaraha-mivavaka.",
      },
      {
        date: "Ny volana novambra 2012",
        text: "Nanaovana ny asa sy fampaherezana voalohany tao anatin'ny fiaraha-mivavaka izay notapahina fa atao isaky ny 3 volana.",
      },
      {
        date: "Ny 25 déc 2012",
        text: "Fankalazana Krisimasy FPMK , nanaovana ny batisan-jaza voalohany.",
      },
    ],
  },
  {
    year: "2013",
    events: [
      {
        text: "Fitohizan'ny fiaraha-mivavaka hatrany .",
      },
      {
        date: "Alahady 13 Oktobra 2013",
        text: "FITOKANANA Ofisialy ny FJKM Québec, fiangonana izay iandraiketan'ny Mpitandrina: Perline Cooper sy ny komity fitokanana: Njaka, Haja, Mamitiana, Nirina, José.",
      },
      {
        date: "Nov 2013",
        text: "fifidianana ny diakona 10 mianadahy (5 lahy + 5 vavy) hiandraikitra ny fiangonana niampy 4 mianadahy fiandry (2 lahy + 2 lahy)",
      },
      {
        date: "Déc 2013",
        text: "Fanombohan'ny Fiofanana diakona",
      },
      {
        date: "Mars 2014",
        text: "fifidianana Biraom-piangonana",
      },
      {
        date: "6 Avril 2014",
        text: "Fanokanana ireo Diakona voalohany eto amin'ny FJKM Québec.",
      },
    ],
  },
  {
    year: "2014",
    events: [
      {
        text: "Nanomboka teo ny nitombo ho indroa isam-bolana ny fotoam-pivavahana ka ny alahady voalohany voalohany izay hanaovana ny fandraisana ny fanasan'ny Tompo miaraka amin'I Past. Perline sy ny alahady fahatelo izay tanterahin'ny diakona. Ny alahady iray ankoatr'ireo no anatanterahana ny Vondrom-bavaky ny fiangonana.",
      },
      {
        date: "Paska 2014",
        text: "Nanomboka teo ny fanafarana Pasitera hiandraikitra ny Paska (Akamamisy masina sy Zoma masina ary ny alahadin'ny paska) sy ny krismasy.",
      },
      {
        date: "Ny 6 avril 2014",
        text: "Nahazo ny fiangonana Anglikana St Michael Sillery , 1800 chemin de Saint Loius (code postale) ho fiangonana raikitra hanatanterahana ny fotoam-pivavahana isam-bolana ny FJKM Québec.",
      },
      {
        date: "Ny 11 mai 2014",
        text: "Nanomboka ny fanaovana vondrom-bavaka (cellule de prière).",
      },
      {
        date: "Ny 1 juin 2014",
        text: "Nanomboka ny Sekoly Alahady ho an'ny olondehibe izay hianarana ny boky \"Tokatrano sambatra\"",
      },
      {
        date: "……………………….",
        text: "Dinika voalohany nifanaovan'ny Fiangonana telo tafo (FJKM Montreal, FJKM Québec, FPMO Ottawa) nandinihana ny hanaovana fitandremana iray ny telo tafo, sy nisafidianana ny synodam-paritany izay hametrahana izany fitandremana izany.",
      },
      {
        date: "Ny 24 Desambra 2014",
        text: "Fihaonana faharoa ho an'ny telo tafo nifidianana ny birao ho an'ny Telo tafo sy namolavolana ny hevitra rehetra ho entina eo amin'Atoa Lala Rasendrahasina mikasika ny ho avin'ny fiangonana tsirairay sy ny fitandremana.",
      },
    ],
  },
  {
    year: "2015",
    events: [
      {
        date: "Janoary 2015",
        text: "nampiana iray (alahady fahaefatra) ny fotoampivavahana ka ny diakona no manatanteraka izany. Marihina fa ny alahady faharoa izay alahady tsy misy fotoam-pivavahana no hanaovana ny cellule de prière.",
      },
    ],
  },
];
