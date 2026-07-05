export interface CategorySubtype {
  slug: string;
  name: { uz: string; ru: string };
}

export interface Category {
  slug: string;
  name: { uz: string; ru: string };
  description: { uz: string; ru: string };
  /** Sub-links shown under the category heading in the mega-menu (4-10 items). */
  subtypes: CategorySubtype[];
}

/**
 * The 8 top-level categories. This exact list drives three things at once:
 * the mega-menu columns, the "Shop by Category" homepage grid, and the
 * category-showcase blocks further down the homepage. Add a 9th category
 * here and it appears everywhere automatically — nothing else to touch.
 */
export const categories: Category[] = [
  {
    slug: "production-line",
    name: { uz: "Ishlab chiqarish liniyasi", ru: "Производственная линия" },
    description: {
      uz: "Boshidan oxirigacha avtomatlashtirilgan to‘liq ishlab chiqarish liniyalari.",
      ru: "Полностью автоматизированные производственные линии «под ключ».",
    },
    subtypes: [
      { slug: "cosmetic-production-line", name: { uz: "Kosmetika ishlab chiqarish liniyasi", ru: "Линия производства косметики" } },
      { slug: "beverage-production-line", name: { uz: "Ichimlik ishlab chiqarish liniyasi", ru: "Линия производства напитков" } },
    ],
  },
  {
    slug: "packing-machine",
    name: { uz: "Qadoqlash mashinasi", ru: "Упаковочное оборудование" },
    description: {
      uz: "Vertikal va gorizontal avtomatik qadoqlash, stik-paket, ko‘ptarozili va choy qadoqlash uskunalari.",
      ru: "Автоматы вертикальной и горизонтальной упаковки, стик-пак, многоголовочные весовые и чайные линии.",
    },
    subtypes: [
      { slug: "vertical-form-fill-seal", name: { uz: "Vertikal qadoqlash (VFFS)", ru: "Вертикальная упаковка (VFFS)" } },
      { slug: "horizontal-form-fill-seal", name: { uz: "Gorizontal qadoqlash (HFFS)", ru: "Горизонтальная упаковка (HFFS)" } },
      { slug: "stickpack-packing", name: { uz: "Stik-paket qadoqlash", ru: "Упаковка в стик-пакеты" } },
      { slug: "multihead-weigher-packing", name: { uz: "Ko‘ptarozili qadoqlash", ru: "Многоголовочная весовая упаковка" } },
      { slug: "tea-bag-packing", name: { uz: "Choy qadoqlash", ru: "Упаковка чая" } },
      { slug: "capsule-packing", name: { uz: "Kapsula qadoqlash", ru: "Упаковка в капсулы" } },
      { slug: "specialty-packing", name: { uz: "Maxsus qadoqlash", ru: "Специальная упаковка" } },
    ],
  },
  {
    slug: "filling-machine",
    name: { uz: "To‘ldirish mashinasi", ru: "Розливное оборудование" },
    description: {
      uz: "Suyuqlik, pasta, granula va kukun mahsulotlarini aniqlik bilan to‘ldirish uskunalari.",
      ru: "Оборудование для точного розлива жидкостей, паст, гранул и порошков.",
    },
    subtypes: [
      { slug: "liquid", name: { uz: "Suyuqlik", ru: "Жидкость" } },
      { slug: "paste", name: { uz: "Pasta", ru: "Паста" } },
      { slug: "powder", name: { uz: "Kukun", ru: "Порошок" } },
      { slug: "granule", name: { uz: "Granula", ru: "Гранулы" } },
      { slug: "piston-filling", name: { uz: "Porshenli to‘ldirish", ru: "Поршневой розлив" } },
    ],
  },
  {
    slug: "capping-machine",
    name: { uz: "Qopqoqlash mashinasi", ru: "Укупорочное оборудование" },
    description: {
      uz: "Avtomatik va yarim avtomatik qopqoq o‘rnatish, burash va muhrlash tizimlari.",
      ru: "Автоматические и полуавтоматические системы укупорки и запечатывания.",
    },
    subtypes: [
      { slug: "screw-capping", name: { uz: "Burama qopqoqlash", ru: "Закручивание крышек" } },
      { slug: "press-on-capping", name: { uz: "Bosib o‘rnatish", ru: "Прессовая укупорка" } },
      { slug: "ropp-capping", name: { uz: "ROPP qopqoqlash", ru: "ROPP укупорка" } },
      { slug: "snap-capping", name: { uz: "Bosma (snap) qopqoq", ru: "Укупорка защёлкой" } },
      { slug: "rotary-capping", name: { uz: "Aylanma qopqoqlash", ru: "Роторная укупорка" } },
      { slug: "cap-feeding-closing", name: { uz: "Qopqoq yetkazish va yopish", ru: "Подача и закрытие крышек" } },
      { slug: "metal-lid-seaming", name: { uz: "Metall qopqoq zichlash", ru: "Закатка металлических крышек" } },
    ],
  },
  {
    slug: "labeling-machine",
    name: { uz: "Etiketkalash mashinasi", ru: "Этикетировочное оборудование" },
    description: {
      uz: "Dumaloq, kvadrat va yassi idishlar uchun aniq etiketka yopishtirish uskunalari.",
      ru: "Оборудование для точного нанесения этикеток на круглую, квадратную и плоскую тару.",
    },
    subtypes: [
      { slug: "round-bottle-labeling", name: { uz: "Dumaloq shisha etiketkalash", ru: "Этикетирование круглых бутылок" } },
      { slug: "flat-surface-labeling", name: { uz: "Yassi sirt etiketkalash", ru: "Этикетирование плоских поверхностей" } },
      { slug: "wrap-around-labeling", name: { uz: "O‘rab etiketkalash", ru: "Этикетирование обёрткой" } },
      { slug: "opp-labeling", name: { uz: "OPP plyonka etiketkalash", ru: "Этикетирование OPP плёнкой" } },
    ],
  },
  {
    slug: "sealing-machine",
    name: { uz: "Muhrlash mashinasi", ru: "Оборудование для запечатывания" },
    description: {
      uz: "Idish og‘zini germetik yopish uchun induksion, vakuum va boshqa muhrlash tizimlari.",
      ru: "Индукционные, вакуумные и другие системы герметичного запечатывания тары.",
    },
    subtypes: [
      { slug: "induction-sealing", name: { uz: "Induksion muhrlash", ru: "Индукционное запечатывание" } },
      { slug: "band-sealing", name: { uz: "Lentali muhrlash", ru: "Ленточное запечатывание" } },
      { slug: "vacuum-sealing", name: { uz: "Vakuumli muhrlash", ru: "Вакуумное запечатывание" } },
      { slug: "bag-sealing", name: { uz: "Paket muhrlash", ru: "Запечатывание пакетов" } },
    ],
  },
  {
    slug: "printing-machine",
    name: { uz: "Bosma mashinasi", ru: "Маркировочное оборудование" },
    description: {
      uz: "Sana, partiya va shtrix-kodlarni qadoqqa aniq va tez tushirish uskunalari.",
      ru: "Оборудование для точного и быстрого нанесения даты, партии и штрих-кодов на упаковку.",
    },
    subtypes: [
      { slug: "inkjet-printing", name: { uz: "Siyoh purkash bosma", ru: "Струйная печать" } },
      { slug: "laser-printing", name: { uz: "Lazerli bosma", ru: "Лазерная маркировка" } },
      { slug: "date-coding", name: { uz: "Sana kodlash", ru: "Датирование" } },
      { slug: "batch-coding", name: { uz: "Partiya kodlash", ru: "Кодирование партии" } },
    ],
  },
  {
    slug: "food-industry",
    name: { uz: "Oziq-ovqat sanoati", ru: "Пищевая промышленность" },
    description: {
      uz: "Oziq-ovqat sanoatiga mos, gigiena talablariga javob beradigan maxsus uskunalar.",
      ru: "Специализированное оборудование для пищевой промышленности, отвечающее санитарным нормам.",
    },
    subtypes: [],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

/**
 * Only categories that currently have at least one real product — used to
 * keep nav/footer links from pointing at thin "no products yet" pages while
 * stock is still limited to Packing/Filling/Capping.
 */
export function getPopulatedCategories(products: { data: { category: string } }[]): Category[] {
  const populatedSlugs = new Set(products.map((p) => p.data.category));
  return categories.filter((c) => populatedSlugs.has(c.slug));
}
