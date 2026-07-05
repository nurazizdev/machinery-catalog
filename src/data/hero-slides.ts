import type { ImageMetadata } from "astro";
import slide1 from "../assets/products/gorizontal-qadoqlash-uskunasi-450-model.png";
import slide2 from "../assets/products/suyuqliklar-mahsulotlarni-avtomatik-quyish-uskunasi-bunkersiz-lfm-10.jpg";
import slide3 from "../assets/products/qopqoq-yopish-uskunasi-yuqori-tezlikli.jpg";
import slide4 from "../assets/products/avtomatik-vertical-qadoqlash-uskunasi-chashkali.png";
import mainVideo from "../assets/product-videos/main-video.mp4";
import secondVideo from "../assets/product-videos/video_2026-02-25_11-42-19.mp4";

export interface HeroSlide {
  image: ImageMetadata; // used as poster (video slides) or the slide itself (image slides)
  video?: string;
  headline: { uz: string; ru: string };
  subtext: { uz: string; ru: string };
  ctaLabel: { uz: string; ru: string };
  ctaHref: string;
}

/** Replace these images/videos with dedicated hero-banner footage whenever it's ready. */
export const heroSlides: HeroSlide[] = [
  {
    image: slide1,
    video: mainVideo,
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
    video: secondVideo,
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
