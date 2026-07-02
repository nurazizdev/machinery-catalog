export interface Category {
  slug: string;
  name: { uz: string; ru: string };
  description: { uz: string; ru: string };
}

/**
 * Starter set of 3 categories to match the homepage example (step 4 of the build).
 * Add more entries here as new machine types are added — nothing else needs to change,
 * the category grid and mega-menu both read from this list.
 */
export const categories: Category[] = [
  {
    slug: "filling-machines",
    name: { uz: "To‘ldirish mashinalari", ru: "Розливное оборудование" },
    description: {
      uz: "Suyuqlik, pasta, granula va kukun mahsulotlarini aniqlik bilan to‘ldirish uskunalari.",
      ru: "Оборудование для точного розлива жидкостей, паст, гранул и порошков.",
    },
  },
  {
    slug: "capping-machines",
    name: { uz: "Qopqoqlash mashinalari", ru: "Укупорочное оборудование" },
    description: {
      uz: "Avtomatik va yarim avtomatik qopqoq o‘rnatish, burash va muhrlash tizimlari.",
      ru: "Автоматические и полуавтоматические системы укупорки и запечатывания.",
    },
  },
  {
    slug: "labeling-machines",
    name: { uz: "Etiketkalash mashinalari", ru: "Этикетировочное оборудование" },
    description: {
      uz: "Dumaloq, kvadrat va yassi idishlar uchun aniq etiketka yopishtirish uskunalari.",
      ru: "Оборудование для точного нанесения этикеток на круглую, квадратную и плоскую тару.",
    },
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
