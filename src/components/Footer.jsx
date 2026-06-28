import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest py-16 border-t border-outline-variant/10" id="footer">
      <div className="px-margin-desktop max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-gutter mb-16">
          <div className="max-w-sm space-y-6">
            <div className="flex items-center">
              <Link href="/" className="logo flex items-center">
                <img
                  src="/logo.png"
                  alt="Praverra Logo"
                  className="h-20 w-auto object-contain"
                  style={{
                    filter: "invert(1) brightness(1.5) contrast(3)",
                    mixBlendMode: "multiply",
                  }}
                />
              </Link>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Creating timeless spaces through the pursuit of perfection in form and function. Designed for the perfect flow.
            </p>
            <div className="flex gap-6">
              {/* Instagram */}
              <a href="https://www.instagram.com/praverraindia?igsh=MXZxcDlyZGg3bWoxeQ==" target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-colors duration-300" title="Instagram">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              {/* X (formerly Twitter) */}
              <a href="https://x.com/Praverraindia" target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-colors duration-300" title="X (Twitter)">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/arpit-jain-20a81a419?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="text-on-surface-variant hover:text-primary transition-colors duration-300" title="LinkedIn">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-20">
            <div className="flex flex-col gap-3">
              <span className="font-label-md text-label-md uppercase tracking-widest text-secondary mb-1">Products</span>
              <Link href="/category/overhead-showers" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300">
                Overhead Showers
              </Link>
              <Link href="/category/hand-showers" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300">
                Hand Showers
              </Link>
              <Link href="/category/health-faucets" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300">
                Health Faucets
              </Link>
              <Link href="/category/drainers" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300">
                Drainers
              </Link>
              <Link href="/category/accessories" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300">
                Accessories
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-label-md text-label-md uppercase tracking-widest text-secondary mb-1">Support</span>
              <Link href="/warranty" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors duration-300">
                Warranty
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-label-md text-label-md uppercase tracking-widest text-secondary mb-1">Office</span>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Panipat, Haryana<br />
                India<br />
                Phone: +91 98175 09817<br />
                Email: info@praverra.in
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-outline-variant/10 gap-gutter">
          <p className="font-body-md text-[13px] text-on-surface-variant/60">
            © 2026 Praverra Luxury Bathware. Designed for perfect flow.
          </p>
          <div className="flex gap-8">
            <Link href="/privacy" className="font-label-md text-[10px] uppercase tracking-widest text-on-surface-variant/60 hover:text-primary transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="font-label-md text-[10px] uppercase tracking-widest text-on-surface-variant/60 hover:text-primary transition-colors duration-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
