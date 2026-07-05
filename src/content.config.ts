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

const productSchema = ({ image }: { image: () => z.ZodType<ImageMetadata> }) =>
  z.object({
    name: z.string(),
    category: z.string(), // slug from src/data/categories.ts
    shortDescription: z.string(),
    mainImage: image(),
    galleryImages: z.array(image()).min(1),
    demoVideo: z.preprocess(blankToUndefined, z.string().url().optional()), // YouTube URL, shown as the first gallery item when present
    specs: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ),
    datasheetPdf: z.preprocess(blankToUndefined, z.string().optional()), // path under /public, e.g. "/datasheets/model.pdf"
    industries: z.array(z.string()).default([]), // slugs from src/data/industries.ts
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

export const collections = {
  "products-uz": productsUz,
  "products-ru": productsRu,
  collaborators,
};
