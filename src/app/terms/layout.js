export const metadata = {
  title: "Terms & Conditions | Praverra",
  description: "Read the terms and conditions of using the Praverra luxury bathware website and services.",
  alternates: {
    canonical: "https://www.praverra.in/terms",
  },
  openGraph: {
    title: "Terms & Conditions | Praverra",
    description: "Read the terms and conditions of using the Praverra luxury bathware website and services.",
    url: "https://www.praverra.in/terms",
    images: [
      {
        url: "/logo domain.png",
        alt: "Praverra Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Praverra",
    description: "Read the terms and conditions of using the Praverra luxury bathware website and services.",
    images: ["/logo domain.png"],
  },
};

export default function TermsLayout({ children }) {
  return <>{children}</>;
}
