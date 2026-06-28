"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/data/products";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Monitor scroll behavior to make navbar compact
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showTransparent = pathname === "/" && !scrolled;

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        showTransparent
          ? "h-28 bg-transparent border-transparent py-6"
          : scrolled
            ? "h-20 bg-surface/95 glass-nav border-outline-variant/10 py-3"
            : "h-28 bg-surface/80 glass-nav border-outline-variant/10 py-6"
      }`}
    >
      <div className="flex justify-between items-center h-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {/* LOGO */}
        <Link href="/" className="logo flex items-center justify-start shrink-0">
          <img
            src="/logo.png"
            alt="Praverra Logo"
            className={`w-auto object-contain transition-all duration-300 ${
              showTransparent
                ? "h-[64px] sm:h-[76px] lg:h-[96px]"
                : scrolled
                  ? "h-[50px] sm:h-[58px] lg:h-[68px]"
                  : "h-[64px] sm:h-[76px] lg:h-[96px]"
            }`}
            style={
              showTransparent
                ? {
                    filter: "brightness(0.6) contrast(4)",
                    mixBlendMode: "screen",
                  }
                : {
                    filter: "invert(1) brightness(1.5) contrast(3)",
                    mixBlendMode: "multiply",
                  }
            }
          />
        </Link>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden lg:flex gap-8 items-center">
          {categories.map((cat) => {
            const isActive = pathname === `/category/${cat.id}` || 
              (cat.subcategories && cat.subcategories.some(sub => pathname === `/category/${sub.id}`));
            
            if (cat.subcategories) {
              return (
                <div key={cat.id} className="relative group py-2">
                  <Link
                    href={`/category/${cat.id}`}
                    className={`font-label-md text-[11px] uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-1 ${
                      isActive 
                        ? (showTransparent ? "text-white pb-0.5 border-b border-white" : "text-primary pb-0.5 border-b border-primary")
                        : (showTransparent ? "text-white/80 hover:text-white" : "text-on-surface-variant hover:text-primary")
                    }`}
                  >
                    {cat.name}
                    <span className="material-symbols-outlined text-[14px] transition-transform duration-300 group-hover:rotate-180">
                      keyboard_arrow_down
                    </span>
                  </Link>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-48 bg-surface-container-high/95 glass-nav border border-outline-variant/15 rounded-md shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 z-50">
                    {cat.subcategories.map((sub) => {
                      const isSubActive = pathname === `/category/${sub.id}`;
                      return (
                        <Link
                          key={sub.id}
                          href={`/category/${sub.id}`}
                          className={`block px-4 py-2.5 text-[10px] uppercase tracking-[0.15em] font-label-md transition-colors duration-250 ${
                            isSubActive
                              ? "text-primary bg-primary/5"
                              : "text-on-surface-variant hover:text-primary hover:bg-surface-variant/30"
                          }`}
                        >
                          {sub.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                className={`font-label-md text-[11px] uppercase tracking-[0.2em] transition-all duration-300 py-2 ${
                  isActive 
                    ? (showTransparent ? "text-white border-b border-white pb-0.5" : "text-primary border-b border-primary pb-0.5")
                    : (showTransparent ? "text-white/80 hover:text-white" : "text-on-surface-variant hover:text-primary")
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className={`font-label-md text-[11px] uppercase tracking-[0.2em] transition-all duration-300 py-2 ${
              pathname === "/contact" 
                ? (showTransparent ? "text-white border-b border-white pb-0.5" : "text-primary border-b border-primary pb-0.5")
                : (showTransparent ? "text-white/80 hover:text-white" : "text-on-surface-variant hover:text-primary")
            }`}
          >
            Contact
          </Link>
        </div>

        {/* ICONS PANEL - Mobile Toggle Only */}
        <div className="flex items-center gap-6">
          {/* Mobile Menu Icon */}
          <button 
            className={`lg:hidden transition-colors ${showTransparent ? "text-white" : "text-primary"}`} 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="material-symbols-outlined text-[28px]">{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {/* MOBILE NAV MENU */}
      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-surface-container-low border-b border-outline-variant/20 flex flex-col p-6 gap-4 glass-nav z-40 animate-fade-in max-h-[80vh] overflow-y-auto">
          {categories.map((cat) => {
            if (cat.subcategories) {
              return (
                <div key={cat.id} className="flex flex-col border-b border-outline-variant/10 pb-2">
                  <Link
                    href={`/category/${cat.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="font-label-md text-label-md uppercase tracking-widest text-on-surface py-2 font-semibold"
                  >
                    {cat.name}
                  </Link>
                  <div className="flex flex-col pl-4 gap-2">
                    {cat.subcategories.map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/category/${sub.id}`}
                        onClick={() => setMenuOpen(false)}
                        className="font-label-md text-[12px] uppercase tracking-widest text-on-surface-variant hover:text-primary py-1.5"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                onClick={() => setMenuOpen(false)}
                className="font-label-md text-label-md uppercase tracking-widest text-on-surface py-2 border-b border-outline-variant/10"
              >
                {cat.name}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="font-label-md text-label-md uppercase tracking-widest text-on-surface py-2"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
