export const metadata = {
  title: "Contact Us | Praverra",
  description: "Get in touch with the Praverra client relations team for specifications, catalog requests, or design queries.",
  alternates: {
    canonical: "https://www.praverra.in/contact",
  },
  openGraph: {
    title: "Contact Us | Praverra",
    description: "Get in touch with the Praverra client relations team for specifications, catalog requests, or design queries.",
    url: "https://www.praverra.in/contact",
    images: [
      {
        url: "/logo domain.png",
        alt: "Praverra Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Praverra",
    description: "Get in touch with the Praverra client relations team for specifications, catalog requests, or design queries.",
    images: ["/logo domain.png"],
  },
};

export default function ContactLayout({ children }) {
  return <>{children}</>;
}
