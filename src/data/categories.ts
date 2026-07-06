export interface Category {
  slug: string;
  name: { uz: string; ru: string };
  description: { uz: string; ru: string };
  /** Line-icon path data (one or more subpaths), drawn in a 24x24 viewBox. */
  icon: string;
}

/**
 * The 10 top-level categories. This exact list drives three things at once:
 * the mega-menu, the "Uskunalar" homepage grid, and the category pages.
 * Add an 11th category here and it appears everywhere automatically —
 * nothing else to touch except the CMS config's select options.
 */
export const categories: Category[] = [
  {
    slug: "vertical-packing",
    name: { uz: "Vertikal qadoqlash uskunalari", ru: "Оборудование для вертикальной упаковки" },
    description: {
      uz: "Kukun, granula, don va boshqa sochiluvchan mahsulotlarni plyonka rulonidan avtomatik shakllantirib, o‘lchab va muhrlaydigan vertikal qadoqlash uskunalari.",
      ru: "Оборудование для вертикальной упаковки сыпучих продуктов — порошков, гранул, круп — с автоматическим формированием пакета из рулонной плёнки, дозированием и запечатыванием.",
    },
    icon: "M8 3h8l1 4-1 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V9L7 7Z M8 9h8",
  },
  {
    slug: "horizontal-packing",
    name: { uz: "Gorizontal qadoqlash uskunalari", ru: "Оборудование для горизонтальной упаковки" },
    description: {
      uz: "Konditer, non mahsulotlari va boshqa shtuchli buyumlarni gorizontal oqim usulida plyonkaga o‘rab qadoqlaydigan avtomatik uskunalar.",
      ru: "Автоматическое оборудование для горизонтальной упаковки в плёнку методом флоу-пак — кондитерских, хлебобулочных и других штучных изделий.",
    },
    icon: "M3 12h3 M18 12h3 M6 8h12v8H6Z M9 8v8 M15 8v8",
  },
  {
    slug: "filling-machine",
    name: { uz: "Dozatorlar", ru: "Дозаторы" },
    description: {
      uz: "Suyuq, pastasimon va quyuq mahsulotlarni idishlarga aniq hajmda to‘ldiruvchi dozalash uskunalari.",
      ru: "Дозирующее оборудование для точного розлива жидких, пастообразных и вязких продуктов в тару.",
    },
    icon: "M12 2c2.2 3 4.4 5.6 4.4 8a4.4 4.4 0 1 1-8.8 0C7.6 7.6 9.8 5 12 2Z M6 15h12l-1.2 5a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.6Z",
  },
  {
    slug: "capping-machine",
    name: { uz: "Qopqoq yopish uskunalari", ru: "Укупорочное оборудование" },
    description: {
      uz: "Idishlarni qopqoq bilan avtomatik yopadigan, buraydigan va zichlaydigan uskunalar.",
      ru: "Оборудование для автоматической укупорки, закручивания и герметизации тары крышками.",
    },
    icon: "M9 2h6v3l1.5 2.5V20a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V7.5L9 5Z M9 5h6",
  },
  {
    slug: "labeling-machine",
    name: { uz: "Etiketka uskunalari", ru: "Этикетировочное оборудование" },
    description: {
      uz: "Dumaloq, kvadrat va yassi idishlarga aniq etiketka yopishtiradigan uskunalar.",
      ru: "Оборудование для точного нанесения этикеток на круглую, квадратную и плоскую тару.",
    },
    icon: "M3 11 12 2h6a3 3 0 0 1 3 3v6l-9 9a2 2 0 0 1-2.8 0l-6.2-6.2a2 2 0 0 1 0-2.8Z M16.3 7.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z",
  },
  {
    slug: "vacuum-packing",
    name: { uz: "Vakuum qadoqlash uskunalari", ru: "Вакуумная упаковка" },
    description: {
      uz: "Mahsulot muddatini uzaytirish uchun paketdagi havoni so‘rib chiqarib germetik yopadigan vakuum qadoqlash uskunalari.",
      ru: "Оборудование для вакуумной упаковки — удаляет воздух из пакета и герметично запечатывает его для увеличения срока хранения продукта.",
    },
    icon: "M7 4h10v6c0 5-2 9-5 10-3-1-5-5-5-10Z M9 10l3 2-3 2 M15 10l-3 2 3 2",
  },
  {
    slug: "thermo-packing",
    name: { uz: "Termoqadoqlash uskunalari", ru: "Термоупаковка" },
    description: {
      uz: "Issiqlik ta’sirida qisiladigan plyonka yordamida mahsulotni zich va chidamli qadoqqa o‘raydigan termoqadoqlash uskunalari.",
      ru: "Оборудование для термоусадочной упаковки — плотно облегает продукт термоплёнкой под воздействием тепла.",
    },
    icon: "M5 20h14 M7 20v-6c0-1.5 1-2 1-3.5S7 8 7 8 M12 20v-6c0-1.5 1-2 1-3.5S12 8 12 8 M17 20v-6c0-1.5 1-2 1-3.5S17 8 17 8",
  },
  {
    slug: "printing-machine",
    name: { uz: "Chop etish uskunalari", ru: "Маркировочное оборудование" },
    description: {
      uz: "Sana, partiya va shtrix-kodlarni qadoqqa aniq va tez tushiradigan bosma uskunalari.",
      ru: "Оборудование для быстрого и точного нанесения даты, партии и штрих-кодов на упаковку.",
    },
    icon: "M6 8V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v4 M4 8h16v7a1 1 0 0 1-1 1h-2v4H7v-4H5a1 1 0 0 1-1-1Z M8 12h8",
  },
  {
    slug: "production-line",
    name: { uz: "Liniyalar", ru: "Производственные линии" },
    description: {
      uz: "Bir nechta operatsiyani (to‘ldirish, yopish, qadoqlash) yagona oqimda bajaradigan kombinatsiyalashgan ishlab chiqarish liniyalari.",
      ru: "Комбинированные производственные линии, объединяющие несколько операций — дозирование, укупорку, упаковку — в единый поток.",
    },
    icon: "M3 17h18 M3 20h18 M6 17v-3h3v3 M11 17v-5h3v5 M16 17v-2h3v2",
  },
  {
    slug: "other-machine",
    name: { uz: "Boshqa uskunalar", ru: "Другое оборудование" },
    description: {
      uz: "Choy, kapsula, konveyerli qadoqlash va boshqa maxsus vazifalar uchun mo‘ljallangan qo‘shimcha uskunalar.",
      ru: "Дополнительное оборудование для чая, капсул, конвейерной упаковки и других специальных задач.",
    },
    icon: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
