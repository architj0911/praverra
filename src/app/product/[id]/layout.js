import { products } from "@/data/products";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return {
      title: "Product Not Found | Praverra",
      description: "Discover premium bathware, faucets, showers, drainers, and luxury bathroom accessories crafted for modern living.",
    };
  }

  const title = `${product.name} | Praverra`;
  const description = product.tagline || product.description;
  const canonicalUrl = `https://www.praverra.in/product/${id}`;
  const imageUrl = product.image || "/logo domain.png";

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
          url: imageUrl,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default function ProductLayout({ children }) {
  return <>{children}</>;
}
