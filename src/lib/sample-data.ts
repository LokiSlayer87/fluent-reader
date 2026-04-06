import { TextContent, VocabWord } from "./types";

export const SAMPLE_TEXTS: TextContent[] = [
  {
    id: "1",
    title: "El Principito",
    author: "Antoine de Saint-Exupéry",
    language: "es",
    coverColor: "from-amber-400 to-orange-500",
    content: `Cuando yo tenía seis años vi una vez una lámina magnífica en un libro sobre la selva virgen que se llamaba "Historias vividas". Representaba una serpiente boa que se tragaba a una fiera. He aquí la copia del dibujo.

En el libro se decía: "Las serpientes boas tragan a su presa entera, sin masticarla. Luego no pueden moverse y duermen durante los seis meses que dura su digestión."

Reflexioné mucho entonces sobre las aventuras de la selva y, a mi vez, logré trazar con un lápiz de colores mi primer dibujo. Mi dibujo número uno. Era así.

Enseñé mi obra maestra a las personas grandes y les pregunté si mi dibujo les daba miedo.

Me respondieron: "¿Por qué habría de dar miedo un sombrero?"

Mi dibujo no representaba un sombrero. Representaba una serpiente boa que digería un elefante. Dibujé entonces el interior de la serpiente boa, a fin de que las personas grandes pudieran comprender. Siempre necesitan explicaciones.`,
    totalWords: 156,
    readProgress: 0,
    addedAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    title: "Le Petit Prince",
    author: "Antoine de Saint-Exupéry",
    language: "fr",
    coverColor: "from-blue-400 to-indigo-500",
    content: `Lorsque j'avais six ans j'ai vu, une fois, une magnifique image, dans un livre sur la Forêt Vierge qui s'appelait "Histoires Vécues". Ça représentait un serpent boa qui avalait un fauve.

Dans le livre il était dit: "Les serpents boas avalent leur proie tout entière, sans la mâcher. Ensuite ils ne peuvent plus bouger et ils dorment pendant les six mois de leur digestion."

J'ai alors beaucoup réfléchi sur les aventures de la jungle et, à mon tour, j'ai réussi, avec un crayon de couleur, à tracer mon premier dessin.`,
    totalWords: 98,
    readProgress: 0,
    addedAt: new Date("2024-02-01"),
  },
  {
    id: "3",
    title: "Der kleine Prinz",
    author: "Antoine de Saint-Exupéry",
    language: "de",
    coverColor: "from-emerald-400 to-teal-500",
    content: `Als ich sechs Jahre alt war, sah ich einmal in einem Buch über den Urwald, das "Erlebte Geschichten" hieß, ein prächtiges Bild. Es stellte eine Riesenschlange dar, wie sie ein Raubtier verschlang.

In dem Buche hieß es: "Die Riesenschlangen verschlingen ihre Beute als Ganzes, ohne sie zu zerbeißen. Daraufhin können sie sich nicht mehr rühren und schlafen sechs Monate, um zu verdauen."

Ich habe damals viel über die Abenteuer des Dschungels nachgedacht, und es gelang mir, mit einem Farbstift meine erste Zeichnung zustande zu bringen.`,
    totalWords: 95,
    readProgress: 0,
    addedAt: new Date("2024-02-10"),
  },
];

// Mock translation dictionary
export const MOCK_TRANSLATIONS: Record<string, Record<string, { translation: string; pronunciation?: string }>> = {
  es: {
    cuando: { translation: "when" },
    yo: { translation: "I" },
    tenía: { translation: "had / was (age)", pronunciation: "teh-NEE-ah" },
    seis: { translation: "six" },
    años: { translation: "years", pronunciation: "AH-nyos" },
    vi: { translation: "I saw" },
    una: { translation: "a / one (fem.)" },
    vez: { translation: "time / once" },
    lámina: { translation: "illustration / plate", pronunciation: "LAH-mee-nah" },
    magnífica: { translation: "magnificent", pronunciation: "mag-NEE-fee-kah" },
    libro: { translation: "book" },
    sobre: { translation: "about / on" },
    selva: { translation: "jungle / forest" },
    virgen: { translation: "virgin / untouched" },
    representaba: { translation: "represented / depicted" },
    serpiente: { translation: "snake / serpent" },
    boa: { translation: "boa" },
    tragaba: { translation: "swallowed" },
    fiera: { translation: "wild beast" },
    dibujo: { translation: "drawing" },
    tragan: { translation: "they swallow" },
    presa: { translation: "prey" },
    entera: { translation: "whole / entire" },
    sin: { translation: "without" },
    masticarla: { translation: "chewing it" },
    pueden: { translation: "they can" },
    moverse: { translation: "move (themselves)" },
    duermen: { translation: "they sleep" },
    durante: { translation: "during" },
    meses: { translation: "months" },
    digestión: { translation: "digestion" },
    reflexioné: { translation: "I reflected / thought" },
    mucho: { translation: "much / a lot" },
    entonces: { translation: "then / at that time" },
    aventuras: { translation: "adventures" },
    logré: { translation: "I managed / succeeded" },
    trazar: { translation: "to trace / draw" },
    lápiz: { translation: "pencil" },
    colores: { translation: "colors" },
    primer: { translation: "first" },
    enseñé: { translation: "I showed / taught" },
    obra: { translation: "work / masterpiece" },
    maestra: { translation: "master / teacher" },
    personas: { translation: "people / persons" },
    grandes: { translation: "big / grown-ups" },
    pregunté: { translation: "I asked" },
    miedo: { translation: "fear" },
    respondieron: { translation: "they responded" },
    sombrero: { translation: "hat" },
    digería: { translation: "was digesting" },
    elefante: { translation: "elephant" },
    dibujé: { translation: "I drew" },
    interior: { translation: "interior / inside" },
    pudieran: { translation: "could (they)" },
    comprender: { translation: "to understand" },
    siempre: { translation: "always" },
    necesitan: { translation: "they need" },
    explicaciones: { translation: "explanations" },
  },
  fr: {
    lorsque: { translation: "when", pronunciation: "lors-kuh" },
    avais: { translation: "had (I)", pronunciation: "ah-VEH" },
    magnifique: { translation: "magnificent" },
    image: { translation: "image / picture" },
    livre: { translation: "book", pronunciation: "LEE-vruh" },
    serpent: { translation: "snake / serpent" },
    avalait: { translation: "swallowed" },
    fauve: { translation: "wild beast", pronunciation: "fohv" },
    proie: { translation: "prey", pronunciation: "prwah" },
    entière: { translation: "whole / entire" },
    mâcher: { translation: "to chew", pronunciation: "mah-SHAY" },
    bouger: { translation: "to move" },
    dorment: { translation: "they sleep" },
    réfléchi: { translation: "reflected / thought" },
    aventures: { translation: "adventures" },
    jungle: { translation: "jungle" },
    réussi: { translation: "succeeded" },
    crayon: { translation: "pencil", pronunciation: "kreh-YON" },
    couleur: { translation: "color" },
    dessin: { translation: "drawing", pronunciation: "deh-SAN" },
  },
  de: {
    als: { translation: "when / as" },
    sechs: { translation: "six", pronunciation: "zeks" },
    jahre: { translation: "years", pronunciation: "YAH-ruh" },
    buch: { translation: "book", pronunciation: "bookh" },
    urwald: { translation: "primeval forest", pronunciation: "OOR-valt" },
    bild: { translation: "picture / image", pronunciation: "bilt" },
    riesenschlange: { translation: "giant snake", pronunciation: "REE-zen-shlang-uh" },
    raubtier: { translation: "predator", pronunciation: "ROWB-teer" },
    verschlang: { translation: "devoured" },
    beute: { translation: "prey", pronunciation: "BOY-tuh" },
    verdauen: { translation: "to digest", pronunciation: "fair-DOW-en" },
    abenteuer: { translation: "adventures", pronunciation: "AH-ben-toy-er" },
    dschungels: { translation: "of the jungle" },
    zeichnung: { translation: "drawing", pronunciation: "TSYKH-noong" },
  },
};

export const SAMPLE_VOCAB: VocabWord[] = [
  {
    id: "v1",
    word: "serpiente",
    translation: "snake / serpent",
    context: "Representaba una serpiente boa que se tragaba a una fiera.",
    status: "learning",
    language: "es",
    encounters: 3,
    lastSeen: new Date(),
    addedAt: new Date("2024-01-16"),
  },
  {
    id: "v2",
    word: "magnífica",
    translation: "magnificent",
    pronunciation: "mag-NEE-fee-kah",
    context: "...vi una vez una lámina magnífica en un libro...",
    status: "new",
    language: "es",
    encounters: 1,
    lastSeen: new Date(),
    addedAt: new Date("2024-01-16"),
  },
  {
    id: "v3",
    word: "aventuras",
    translation: "adventures",
    context: "Reflexioné mucho entonces sobre las aventuras de la selva",
    status: "known",
    language: "es",
    encounters: 8,
    lastSeen: new Date(),
    addedAt: new Date("2024-01-15"),
  },
];
