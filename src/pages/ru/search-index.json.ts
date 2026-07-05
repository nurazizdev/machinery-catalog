import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getImage } from "astro:assets";
import { getCategory } from "../../data/categories";

export const GET: APIRoute = async () => {
  const products = await getCollection("products-ru");

  const items = await Promise.all(
    products.map(async (product) => {
      const optimized = await getImage({ src: product.data.mainImage, width: 96, height: 96 });
      const category = getCategory(product.data.category);
      return {
        slug: product.id,
        name: product.data.name,
        shortDescription: product.data.shortDescription,
        category: product.data.category,
        categoryName: category?.name.ru ?? "",
        image: optimized.src,
      };
    })
  );

  return new Response(JSON.stringify(items), {
    headers: { "Content-Type": "application/json" },
  });
};
