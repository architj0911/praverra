import { products, categories } from "@/data/products";

export default async function sitemap() {
  const baseUrl = "https://www.praverra.in";

  // Base pages
  const routes = ["", "/contact", "/privacy", "/terms", "/warranty"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.5,
  }));

  // Extract all categories dynamically from the data file
  const categorySlugs = [];
  categories.forEach((cat) => {
    categorySlugs.push(cat.id);
    if (cat.subcategories) {
      cat.subcategories.forEach((sub) => {
        categorySlugs.push(sub.id);
      });
    }
  });

  const categoryRoutes = categorySlugs.map((slug) => ({
    url: `${baseUrl}/category/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Extract all product detail pages dynamically
  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/product/${product.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...routes, ...categoryRoutes, ...productRoutes];
}
