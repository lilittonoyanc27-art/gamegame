import { IrregularParticipio, GrammarRule } from './types';

export const IRREGULAR_PARTICIPIOS: IrregularParticipio[] = [
  { infinitive: "hacer", participio: "hecho", armenian: "անել", emoji: "🛠️", isImportant: true },
  { infinitive: "decir", participio: "dicho", armenian: "ասել", emoji: "🗣️", isImportant: true },
  { infinitive: "ver", participio: "visto", armenian: "տեսնել", emoji: "👁️", isImportant: true },
  { infinitive: "escribir", participio: "escrito", armenian: "գրել", emoji: "✍️", isImportant: true },
  { infinitive: "abrir", participio: "abierto", armenian: "բացել", emoji: "🔓", isImportant: true },
  { infinitive: "poner", participio: "puesto", armenian: "դնել / տեղադրել", emoji: "📍", isImportant: true },
  { infinitive: "volver", participio: "vuelto", armenian: "վերադառնալ", emoji: "🔙", isImportant: true },
  { infinitive: "romper", participio: "roto", armenian: "կոտրել", emoji: "💔", isImportant: true },
  { infinitive: "descubrir", participio: "descubierto", armenian: "բացահայտել", emoji: "🔍", isImportant: true },
  { infinitive: "cubrir", participio: "cubierto", armenian: "ծածկել", emoji: "☁️" },
  { infinitive: "freír", participio: "frito", armenian: "տապակել", emoji: "🍳" },
  { infinitive: "resolver", participio: "resuelto", armenian: "լուծել", emoji: "💡" },
  { infinitive: "devolver", participio: "devuelto", armenian: "վերադարձնել", emoji: "🔄" },
  { infinitive: "envolver", participio: "envuelto", armenian: "փաթաթել", emoji: "🎁" },
  { infinitive: "proponer", participio: "propuesto", armenian: "առաջարկել", emoji: "💬" },
  { infinitive: "suponer", participio: "supuesto", armenian: "ենթադրել", emoji: "💭" },
  { infinitive: "exponer", participio: "expuesto", armenian: "բացատրել / ներկայացնել", emoji: "🖼️" },
  { infinitive: "componer", participio: "compuesto", armenian: "կազմել / հորինել", emoji: "🎼" },
];

export const GRAMMAR_RULES: GrammarRule[] = [
  {
    title: "Pretérito Perfecto-ի կառուցվածքը",
    description: "Օգտագործվում է Haber բայի և Participio-ի համադրությամբ:",
    formula: "Haber (he, has, ha, hemos, habéis, han) + Participio",
    examples: [
      { spanish: "He hecho los deberes.", armenian: "Ես արել եմ տնայինները:" },
      { spanish: "He dicho la verdad.", armenian: "Ես ասել եմ ճշմարտությունը:" },
      { spanish: "He visto una película.", armenian: "Ես տեսել եմ մի ֆիլմ:" },
      { spanish: "He escrito una carta.", armenian: "Ես գրել եմ մի նամակ:" },
      { spanish: "He abierto la ventana.", armenian: "Ես բացել եմ պատուհանը:" },
      { spanish: "He puesto la mesa.", armenian: "Ես դրել եմ սեղանը (սեղան եմ գցել):" },
      { spanish: "He vuelto de España.", armenian: "Ես վերադարձել եմ Իսպանիայից:" },
      { spanish: "He roto el móvil.", armenian: "Ես կոտրել եմ հեռախոսը:" },
      { spanish: "He descubierto el secreto.", armenian: "Ես բացահայտել եմ գաղտնիքը:" },
      { spanish: "He resuelto el problema.", armenian: "Ես լուծել եմ խնդիրը:" },
    ]
  }
];
