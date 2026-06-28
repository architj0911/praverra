export const metadata = {
  title: "Warranty Registration | Praverra",
  description: "Register your Praverra product warranty online. Learn about our 1-year leakage warranty and 3-year rusting warranty.",
  alternates: {
    canonical: "https://www.praverra.in/warranty",
  },
  openGraph: {
    title: "Warranty Registration | Praverra",
    description: "Register your Praverra product warranty online. Learn about our 1-year leakage warranty and 3-year rusting warranty.",
    url: "https://www.praverra.in/warranty",
    images: [
      {
        url: "/logo domain.png",
        alt: "Praverra Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Warranty Registration | Praverra",
    description: "Register your Praverra product warranty online. Learn about our 1-year leakage warranty and 3-year rusting warranty.",
    images: ["/logo domain.png"],
  },
};

export default function WarrantyLayout({ children }) {
  return <>{children}</>;
}
