import type { ImageMetadata } from "astro";
import slide1 from "../assets/products/photo_2026-02-25_11-19-55.jpg";
import slide2 from "../assets/products/photo_2026-02-26_17-12-39.jpg";
import slide3 from "../assets/products/photo_2026-02-27_17-36-11.jpg";
import slide4 from "../assets/products/photo_2026-03-26_16-07-20.jpg";

export interface HeroSlide {
  image: ImageMetadata;
  headline: { uz: string; ru: string };
  subtext: { uz: string; ru: string };
  ctaLabel: { uz: string; ru: string };
  ctaHref: string;
}

/** Replace these images with dedicated hero-banner photography whenever it's ready. */
export const heroSlides: HeroSlide[] = [
  {
    image: slide1,
    headline: {
      uz: "Aniqlik va unumdorlik — bir liniyada",
      ru: "Точность и производительность в одной линии",
    },
    subtext: {
      uz: "To‘ldirish, qopqoqlash va etiketkalash uskunalarining to‘liq assortimenti — ishlab chiqarishingiz uchun.",
      ru: "Полный ассортимент оборудования для розлива, укупорки и этикетирования — для вашего производства.",
    },
    ctaLabel: { uz: "Katalogni ko‘rish", ru: "Смотреть каталог" },
    ctaHref: "/products",
  },
  {
    image: slide2,
    headline: {
      uz: "CE va ISO sertifikatlangan uskunalar",
      ru: "Оборудование с сертификатами CE и ISO",
    },
    subtext: {
      uz: "Xalqaro sifat standartlariga javob beradigan, eksportga tayyor sanoat mashinalari.",
      ru: "Промышленное оборудование, готовое к экспорту и соответствующее международным стандартам качества.",
    },
    ctaLabel: { uz: "Narx so‘rash", ru: "Запросить цену" },
    ctaHref: "/contact",
  },
  {
    image: slide3,
    headline: {
      uz: "Farmatsevtikadan kimyogacha — har bir soha uchun",
      ru: "От фармацевтики до химии — для каждой отрасли",
    },
    subtext: {
      uz: "Oziq-ovqat, kosmetika, kimyo va farmatsevtika ishlab chiqarishiga moslashtirilgan yechimlar.",
      ru: "Решения, адаптированные для пищевого, косметического, химического и фармацевтического производства.",
    },
    ctaLabel: { uz: "Sohalarni ko‘rish", ru: "Смотреть отрасли" },
    ctaHref: "/applications",
  },
  {
    image: slide4,
    headline: {
      uz: "O‘rnatishdan keyin ham yoningizdamiz",
      ru: "Мы рядом даже после установки",
    },
    subtext: {
      uz: "Texnik xizmat ko‘rsatish, ehtiyot qismlar va operatorlar uchun o‘qitish bilan to‘liq qo‘llab-quvvatlash.",
      ru: "Полная поддержка: техническое обслуживание, запчасти и обучение операторов.",
    },
    ctaLabel: { uz: "Biz bilan bog‘laning", ru: "Связаться с нами" },
    ctaHref: "/contact",
  },
];
