export interface Industry {
  slug: string;
  name: { uz: string; ru: string };
  description: { uz: string; ru: string };
}

export const industries: Industry[] = [
  {
    slug: "pharmaceutical",
    name: { uz: "Farmatsevtika", ru: "Фармацевтика" },
    description: {
      uz: "GMP talablariga javob beradigan aniqlik va gigiena darajasi.",
      ru: "Точность и гигиена, соответствующие требованиям GMP.",
    },
  },
  {
    slug: "food-beverage",
    name: { uz: "Oziq-ovqat va ichimliklar", ru: "Пищевая промышленность и напитки" },
    description: {
      uz: "Yuqori tezlikda ishlaydigan, oziq-ovqat sanoatiga mos uskunalar.",
      ru: "Высокоскоростное оборудование, пригодное для пищевого производства.",
    },
  },
  {
    slug: "cosmetic",
    name: { uz: "Kosmetika", ru: "Косметика" },
    description: {
      uz: "Krem, jel va parfyumeriya uchun nozik dozalash tizimlari.",
      ru: "Деликатные системы дозирования для кремов, гелей и парфюмерии.",
    },
  },
  {
    slug: "chemical",
    name: { uz: "Kimyo sanoati", ru: "Химическая промышленность" },
    description: {
      uz: "Yopishqoq va agressiv suyuqliklar bilan ishlashga mo‘ljallangan bardoshli uskunalar.",
      ru: "Износостойкое оборудование для вязких и агрессивных жидкостей.",
    },
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
