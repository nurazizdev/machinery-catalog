# How to add a new product (no code changes needed)

This folder is the entire product catalog. Everything the website shows —
homepage product rows, category pages, product detail pages — is generated
automatically from the files in here. To add a new machine, you only need to
add files. You never need to touch any `.astro` component.

## 1. Pick a category slug

Use one of the 10 existing categories (see `src/data/categories.ts`):

`vertical-packing`, `horizontal-packing`, `filling-machine`, `capping-machine`,
`labeling-machine`, `vacuum-packing`, `thermo-packing`, `printing-machine`,
`production-line`, `other-machine`

## 2. Add your images

Drop the product's photos into `src/assets/products/`. Any filename is fine,
just keep it readable (e.g. `rds-xy100-front.jpg`).

## 3. Create the product file(s)

The site is bilingual (Uzbek `uz` + Russian `ru`). Create **one Markdown file
per language**, using the *same filename* in both folders so the site knows
they're the same product:

- `src/content/products/uz/<your-product-slug>.md`
- `src/content/products/ru/<your-product-slug>.md`

The filename (without `.md`) becomes the product's URL slug, e.g.
`rds-xy100-liquid-filler.md` → `/products/rds-xy100-liquid-filler`.

Copy an existing file in either folder as a starting template. The frontmatter
fields are:

```yaml
---
name: "Product name shown on the page"
category: "filling-machine" # must match one of the 10 category slugs above
shortDescription: "One sentence shown on cards and previews."
mainImage: "../../../assets/products/your-image.jpg"
galleryImages:
  - "../../../assets/products/your-image.jpg"
  - "../../../assets/products/your-image-2.jpg" # add as many as you have
demoVideo: "https://youtu.be/xxxxxxxxxxx" # optional — YouTube link, shown first in the gallery
specs:
  - label: "Model"
    value: "RDS-XY100"
  - label: "Capacity"
    value: "10 - 1000 ml"
  # add/remove spec rows freely — there's no fixed list of required specs
datasheetPdf: "/datasheets/rds-xy100.pdf" # optional, put the PDF in /public/datasheets/
industries: ["food-beverage"] # optional, slugs from src/content/industries/
featured: true # true = shows in the homepage "Popular products" row
---

Write the long-form description here as regular Markdown. This becomes the
body text on the product detail page.
```

## 4. That's it

Save both files, and the product automatically appears on:

- its category page (`/products/category/<category-slug>`)
- the homepage product row for that category (if it's one of the featured
  categories on the homepage)
- the homepage "Popular products" section, if `featured: true`
- the "Related products" carousel on other products in the same category

No component code, routing, or build config needs to change.
