import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Products are split into one entry per locale (src/content/products/uz|ru/<slug>.md)
 * so the long-form description lives as native Markdown per language, while the slug
 * (filename) ties the uz/ru pair together as "the same product" across locales.
 * Spec labels are written directly in each file's language — no separate translation
 * lookup needed since the file itself is already locale-scoped.
 */
// The admin CMS writes blank optional string fields as "" rather than omitting
// them, which breaks `.url().optional()` (an empty string isn't a valid URL,
// but isn't "absent" either) — this normalizes "" to undefined before validation
// so leaving an optional field blank in the CMS never fails the content build.
const blankToUndefined = (value: unknown) => (value === "" ? undefined : value);

const productSchema = () =>
  z.object({
    name: z.string(),
    category: z.string(), // slug from src/data/categories.ts
    shortDescription: z.string(),
    // Plain public/ URLs, not the image() helper: the admin CMS repeatedly wrote
    // broken relative paths for these two fields (off-by-one ../ depth against
    // src/content/products/<locale>/), breaking the Netlify build. Root-relative
    // strings have no relative depth to get wrong. Trade-off: no Astro image
    // optimization (resize/webp conversion) for product photos.
    mainImage: z.string(),
    galleryImages: z.array(z.string()).min(1),
    galleryVideos: z.array(z.string()).default([]), // uploaded video files under public/uploads, shown as extra gallery slides after the photos
    demoVideo: z.preprocess(blankToUndefined, z.string().url().optional()), // YouTube URL, shown as the first gallery item when present
    specs: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ),
    datasheetPdf: z.preprocess(blankToUndefined, z.string().optional()), // path under /public, e.g. "/datasheets/model.pdf"
    industries: z.array(z.string()).default([]), // slugs from src/content/industries/
    featured: z.boolean().default(false),
  });

const productsUz = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products/uz" }),
  schema: productSchema,
});

const productsRu = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products/ru" }),
  schema: productSchema,
});

/**
 * Partner/collaborator logos shown in the homepage strip. `logo` is a plain
 * public URL (not the image() helper) because the admin CMS uploads new logos
 * straight into public/uploads/collaborators — a real root-relative path,
 * not a src/assets import — which keeps the CMS media picker simple.
 */
const collaborators = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/collaborators" }),
  schema: z.object({
    name: z.string(),
    logo: z.string(),
  }),
});

/**
 * Homepage hero slideshow. `image` uses the image() helper (src/assets, gets
 * optimized/responsive srcset). `video` is a plain public/ URL string instead —
 * Astro has no video() collection helper, so uploaded clips live under
 * public/uploads/hero-videos and are referenced by their runtime path directly.
 */
const heroSlides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/hero-slides" }),
  schema: ({ image }: { image: () => z.ZodType<ImageMetadata> }) =>
    z.object({
      order: z.number().default(0),
      headline: z.object({ uz: z.string(), ru: z.string() }),
      subtext: z.object({ uz: z.string(), ru: z.string() }),
      ctaLabel: z.object({ uz: z.string(), ru: z.string() }),
      ctaHref: z.string(),
      image: image(),
      video: z.preprocess(blankToUndefined, z.string().optional()),
    }),
});

const watchVideos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/watch-videos" }),
  schema: z.object({
    order: z.number().default(0),
    youtubeId: z.string(),
    title: z.object({ uz: z.string(), ru: z.string() }),
  }),
});

const faqs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/faqs" }),
  schema: z.object({
    order: z.number().default(0),
    question: z.object({ uz: z.string(), ru: z.string() }),
    answer: z.object({ uz: z.string(), ru: z.string() }),
  }),
});

/**
 * Site logo — a single-entry collection (not a "files" JSON doc) purely so it
 * can use the image() helper and get the same src/assets optimization as any
 * other photo on the site.
 */
const branding = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/branding" }),
  schema: ({ image }: { image: () => z.ZodType<ImageMetadata> }) =>
    z.object({
      logo: image(),
    }),
});

/**
 * The full-bleed video promo section between the video grid and the trust
 * section ("Ishlab chiqarish liniyangiz uchun yaratilgan"). Video is a plain
 * public/ URL (same reasoning as hero-slides' video field); poster uses
 * image() for optimization since it's a real photo, not a fallback.
 */
const videoInterstitial = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/video-interstitial" }),
  schema: ({ image }: { image: () => z.ZodType<ImageMetadata> }) =>
    z.object({
      video: z.string(),
      poster: image(),
      heading: z.object({ uz: z.string(), ru: z.string() }),
      subtext: z.object({ uz: z.string(), ru: z.string() }),
    }),
});

/**
 * Optional dedicated banner photo per category (src/data/categories.ts holds
 * the name/description/icon — those rarely change and stay in code; only the
 * photo needs to be swappable without a code change). `slug` must match a
 * category slug in categories.ts. Categories with no entry here fall back to
 * a product photo, then to a plain gradient banner — see CategoryPage.astro.
 */
const categoryImages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/category-images" }),
  schema: ({ image }: { image: () => z.ZodType<ImageMetadata> }) =>
    z.object({
      slug: z.string(),
      image: image().optional(), // absent until an admin uploads one for this category
    }),
});

export const collections = {
  "products-uz": productsUz,
  "products-ru": productsRu,
  collaborators,
  "hero-slides": heroSlides,
  faqs,
  "category-images": categoryImages,
  branding,
  "video-interstitial": videoInterstitial,
  "watch-videos": watchVideos,
};
