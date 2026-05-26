export type SsaLocaleText = {
  fr: string;
  mg: string;
};

export type SsaClassLevel = {
  code: string;
  ageFr: string;
  ageMg: string;
};

export const ssaPage = {
  eyebrow: "Sampana",
  title: "Sekoly Alahady",
  fullName: "Sampana Sekoly Alahady",
  code: "SSA",
  subtitle: {
    fr: "École du dimanche — FJKM Québec",
    mg: "Sekoly Alahady — FJKM Québec",
  },
  verse: {
    text: {
      fr: "Éduque l'enfant d'après la voie qu'il doit suivre! Même quand il sera vieux, il ne s'en écartera pas.",
      mg: "Zaro amin'izay lalana tokony halehany ny zaza, Ka na rehefa antitra aza izy, dia tsy hiala amin'izany.",
    },
    reference: {
      fr: "Proverbes 22.6",
      mg: "Ohabolana 22.6",
    },
  },
  about: {
    title: { fr: "À propos", mg: "Mombamomba ny Sekoly Alahady" },
    fr: "L'École du dimanche est une branche dans l'église de la FJKM Québec qui a vu le jour en 2012.",
    mg: "Ny Sekoly Alahady dia sampana iray ao amin'ny fiangonana FJKM Québec, izay naorina tamin'ny taona 2012.",
  },
  teaching: {
    title: { fr: "L'enseignement", mg: "Ny fampianarana" },
    items: [
      {
        fr: "Tous les dimanches soir : enseignement en ligne sur Zoom",
        mg: "Alahady hariva : fampianarana amin'ny alalan'ny Zoom",
      },
      {
        fr: "2e dimanche de chaque mois : pratique de chant en présentiel",
        mg: "Alahady faharoa ny volana : fianarana hira mivantana any am-piangonana",
      },
      {
        fr: "Chaque dimanche, durant le culte : « 5 minitra ny Sekoly Alahady » dédiées à l'enseignement des jeunes et enfants.",
        mg: "« 5 minitra » ny Sekoly Alahady : fotoana natokana anaty fanompoam-pivavahana hampianarana ny ankizy sy tanora.",
      },
    ],
  },
  members: {
    title: { fr: "Les membres", mg: "Ireo mpikambana" },
    stats: [
      { value: "84", labelFr: "Élèves", labelMg: "Mpianatra" },
      { value: "7", labelFr: "Classes", labelMg: "Kilasy" },
      {
        value: "16",
        labelFr: "Enseignantes et enseignants",
        labelMg: "Mpampianatra sy mpanao 5 minitra",
      },
      { value: "3", labelFr: "Traductrices", labelMg: "Mpandika-teny" },
      {
        value: "7",
        labelFr: "Membres du bureau",
        labelMg: "Birao fitantanana",
      },
    ],
    classesTitle: { fr: "Classes", mg: "Kilasy" },
    classLevels: [
      { code: "K1", ageFr: "4 à 5 ans", ageMg: "4 ka hatramin'ny 5 taona" },
      { code: "K2", ageFr: "6 à 7 ans", ageMg: "6 ka hatramin'ny 7 taona" },
      { code: "K3", ageFr: "8 ans", ageMg: "8 taona" },
      { code: "K4", ageFr: "9 à 11 ans", ageMg: "9 ka hatramin'ny 11 taona" },
      { code: "K5", ageFr: "12 à 14 ans", ageMg: "12 ka hatramin'ny 14 taona" },
      { code: "K7", ageFr: "16 à 17 ans", ageMg: "16 ka hatramin'ny 17 taona" },
      { code: "K8", ageFr: "18 à 22 ans", ageMg: "18 ka hatramin'ny 22 taona" },
    ] satisfies SsaClassLevel[],
    parentsNote: {
      fr: "Parents d'élèves",
      mg: "Ray aman-dreny",
    },
  },
  mission: {
    title: { fr: "Mission", mg: "Tanjona" },
    fr: "L'école du dimanche est une branche éducative chrétienne destinée principalement aux enfants et aux jeunes. Son objectif est d'enseigner aux enfants les valeurs chrétiennes, les histoires bibliques et les principes moraux à travers des récits bibliques, des jeux, des chants et d'autres activités ludiques adaptées à leur âge. Elle permet ainsi de compléter l'enseignement religieux reçu à l'église, tout en offrant aux enfants un espace où ils peuvent poser des questions, explorer leur foi et développer un lien personnel avec les enseignements chrétiens, tout en s'amusant et en créant des souvenirs durables dans leur parcours spirituel.",
    mg: "Ny Sekoly Alahady dia sampam-panabeazana ny ankizy sy ny tanora. Ny tanjony dia ny hampianatra ny ankizy ny soatoavina kristiana, ny tantara ao amin'ny Baiboly ary ny fitsipiky ny fitondran-tena amin'ny alalan'ny tantara, lalao, hira ary fandaharam-potoana hafa mahafinaritra mifanaraka amin'ny taonany. Izany dia mameno ny fampianarana ara-pinoana azo any am-piangonana, sady manome sehatra ahafahan'ny ankizy mametraka fanontaniana, mandinika ny finoany ary mampivelatra ny fifandraisana manokana amin'ny fampianarana kristiana, sady miala voly sy mamorona fahatsiarovana maharitra amin'ny diany ara-panahy.",
  },
  contact: {
    title: { fr: "Contact", mg: "Fifandraisana" },
    email: "sa.fjkm.quebec@gmail.com",
    interac: {
      fr: "Pour faire un don par virement Interac : sa.fjkm.quebec@gmail.com",
      mg: "Fanomezana amin'ny alalan'ny virement Interac : sa.fjkm.quebec@gmail.com",
    },
  },
};
