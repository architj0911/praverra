import { categories } from "@/data/products";

export async function generateMetadata({ params }) {
  const { type } = await params;
  const currentCategorySlug = type || "showers";

  let foundCategory = null;
  for (const cat of categories) {
    if (cat.id === currentCategorySlug) {
      foundCategory = cat;
      break;
    }
    if (cat.subcategories) {
      const sub = cat.subcategories.find((s) => s.id === currentCategorySlug);
      if (sub) {
        foundCategory = sub;
        break;
      }
    }
  }

  const categoryName = foundCategory
    ? foundCategory.name
    : currentCategorySlug.replace("-", " ");
  
  // Format title case (e.g. Health Faucets)
  const formattedName = categoryName
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const title = `${formattedName} Collection | Praverra`;
  const description = `Explore the exquisite ${formattedName} range by Praverra. Premium bathware products designed for perfect flow and modern luxury bathing sanctuaries.`;
  const canonicalUrl = `https://www.praverra.in/category/${currentCategorySlug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: "/logo domain.png",
          alt: "Praverra Logo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/logo domain.png"],
    },
  };
}

export default function CategoryLayout({ children }) {
  return <>{children}</>;
}
