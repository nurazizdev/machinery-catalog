import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getCategory } from "../../data/categories";

export const GET: APIRoute = async () => {
  const products = await getCollection("products-ru");

  const items = products.map((product) => {
    const category = getCategory(product.data.category);
    return {
      slug: product.id,
      name: product.data.name,
      shortDescription: product.data.shortDescription,
      category: product.data.category,
      categoryName: category?.name.ru ?? "",
      image: product.data.mainImage,
    };
  });

  return new Response(JSON.stringify(items), {
    headers: { "Content-Type": "application/json" },
  });
};
