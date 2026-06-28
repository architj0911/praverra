export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        "/api/",
        "/auth/",
        "/cart/",
        "/checkout/",
        "/orders/",
      ],
    },
    sitemap: "https://www.praverra.in/sitemap.xml",
  };
}
