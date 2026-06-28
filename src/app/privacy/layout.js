export const metadata = {
  title: "Privacy Policy | Praverra",
  description: "Read the privacy policy of Praverra luxury bathware and bathroom accessories.",
  alternates: {
    canonical: "https://www.praverra.in/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Praverra",
    description: "Read the privacy policy of Praverra luxury bathware and bathroom accessories.",
    url: "https://www.praverra.in/privacy",
    images: [
      {
        url: "/logo domain.png",
        alt: "Praverra Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Praverra",
    description: "Read the privacy policy of Praverra luxury bathware and bathroom accessories.",
    images: ["/logo domain.png"],
  },
};

export default function PrivacyLayout({ children }) {
  return <>{children}</>;
}
