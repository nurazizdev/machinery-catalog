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
      { slug: "liquid-filling-line", name: { uz: "Suyuqlik to‘ldirish liniyasi", ru: "Линия розлива жидкости" } },
      { slug: "powder-filling-line", name: { uz: "Kukun to‘ldirish liniyasi", ru: "Линия розлива порошка" } },
      { slug: "cosmetic-production-line", name: { uz: "Kosmetika ishlab chiqarish liniyasi", ru: "Линия производства косметики" } },
      { slug: "beverage-production-line", name: { uz: "Ichimlik ishlab chiqarish liniyasi", ru: "Линия производства напитков" } },
      { slug: "turnkey-packaging-line", name: { uz: "To‘liq qadoqlash liniyasi", ru: "Комплексная линия упаковки" } },
    ],
  },
  {
    slug: "packing-machine",
    name: { uz: "Qadoqlash mashinasi", ru: "Упаковочное оборудование" },
    description: {
      uz: "Karton, o‘rash va guruhli qadoqlash uchun avtomatik uskunalar.",
      ru: "Автоматическое оборудование для картонной, групповой и термоусадочной упаковки.",
    },
    subtypes: [
      { slug: "carton-packing", name: { uz: "Karton qadoqlash", ru: "Картонная упаковка" } },
      { slug: "shrink-wrapping", name: { uz: "Termoo‘rash", ru: "Термоусадочная упаковка" } },
      { slug: "cartoning-machine", name: { uz: "Karton qutilash mashinasi", ru: "Картонажная машина" } },
      { slug: "case-packer", name: { uz: "Quti qadoqlagich", ru: "Кейс-пакер" } },
      { slug: "wrapping-machine", name: { uz: "O‘rash mashinasi", ru: "Обёрточная машина" } },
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
    subtypes: [
      { slug: "sauce-filling", name: { uz: "Sous to‘ldirish", ru: "Розлив соусов" } },
      { slug: "snack-packing", name: { uz: "Snek qadoqlash", ru: "Упаковка снеков" } },
      { slug: "dairy-filling", name: { uz: "Sut mahsulotlarini to‘ldirish", ru: "Розлив молочной продукции" } },
      { slug: "bakery-packing", name: { uz: "Non mahsulotlarini qadoqlash", ru: "Упаковка хлебобулочных изделий" } },
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
