import { Manrope, EB_Garamond } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Praverra | Luxury Bathware & Sinks",
  description: "Sculptural water delivery systems. Designed for perfect flow.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${ebGaramond.variable} dark h-full antialiased`}
    >
      <head>
        {/* Load Google Material Symbols */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        {/* Prevent inspections, copying, right-clicks, and source-code access */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('contextmenu', function(e) {
                e.preventDefault();
              });
              document.addEventListener('selectstart', function(e) {
                e.preventDefault();
              });
              document.addEventListener('copy', function(e) {
                e.preventDefault();
              });
              document.addEventListener('dragstart', function(e) {
                e.preventDefault();
              });
              document.addEventListener('keydown', function(e) {
                if (e.key === 'F12' || e.keyCode === 123) {
                  e.preventDefault();
                  return false;
                }
                if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C' || e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) {
                  e.preventDefault();
                  return false;
                }
                if (e.ctrlKey && (e.key === 'u' || e.key === 'U' || e.keyCode === 85)) {
                  e.preventDefault();
                  return false;
                }
                if (e.ctrlKey && (e.key === 's' || e.key === 'S' || e.keyCode === 83)) {
                  e.preventDefault();
                  return false;
                }
              });
            `
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-surface">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
