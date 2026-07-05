"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

export default function CategoryPage() {
  const params = useParams();
  const currentCategorySlug = params.type || "showers";

  // Filter state
  const [sortBy, setSortBy] = useState("New Arrivals");
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Load category details
  let foundCategory = null;
  for (const cat of categories) {
    if (cat.id === currentCategorySlug) {
      foundCategory = cat;
      break;
    }
    if (cat.subcategories) {
      const sub = cat.subcategories.find(s => s.id === currentCategorySlug);
      if (sub) {
        foundCategory = sub;
        break;
      }
    }
  }
  const activeCategory = foundCategory || {
    id: currentCategorySlug,
    name: currentCategorySlug.replace("-", " ")
  };

  // Run filters and sorting
  useEffect(() => {
    let list;
    if (currentCategorySlug === "showers") {
      list = products.filter(p => p.category === "overhead-showers" || p.category === "hand-showers");
    } else if (currentCategorySlug === "drainers") {
      list = products.filter(p => p.category === "shower-drainers" || p.category === "tile-drainers");
    } else {
      list = products.filter(p => p.category === currentCategorySlug);
    }

    // Apply sort
    if (sortBy === "Price: Low to High") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "Price: High to Low") {
      list.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(list);
  }, [currentCategorySlug, sortBy]);

  // Reset filters on category changes
  useEffect(() => {
    setSortBy("New Arrivals");
  }, [currentCategorySlug]);

  // Setup scroll reveals
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible", "opacity-100", "translate-y-0");
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, [filteredProducts]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full flex-grow pt-32">
        {/* Category Header Hero */}
        <section className="py-20 md:py-32 flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
          <span className="font-label-md text-label-md uppercase tracking-[0.3em] text-primary">
            Praverra Design
          </span>
          <h1 className="font-display-lg text-[40px] md:text-display-lg text-on-surface leading-tight capitalize">
            The {activeCategory.name} Collection
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Explore an exquisite range of sculptural design systems. Designed to harmonize with the most refined interiors, each piece is a testament to technical excellence and aesthetic purity.
          </p>
        </section>

        {/* Subcategories Switcher Bar */}
        {(currentCategorySlug === "showers" || currentCategorySlug === "overhead-showers" || currentCategorySlug === "hand-showers") && (
          <div className="flex justify-center gap-8 mb-12 border-b border-outline-variant/10 pb-6">
            <Link
              href="/category/showers"
              className={`font-label-md text-label-md uppercase tracking-[0.2em] transition-all pb-2 ${
                currentCategorySlug === "showers"
                  ? "text-primary border-b-2 border-primary font-semibold"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              All Showers
            </Link>
            <Link
              href="/category/overhead-showers"
              className={`font-label-md text-label-md uppercase tracking-[0.2em] transition-all pb-2 ${
                currentCategorySlug === "overhead-showers"
                  ? "text-primary border-b-2 border-primary font-semibold"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Overhead Showers
            </Link>
            <Link
              href="/category/hand-showers"
              className={`font-label-md text-label-md uppercase tracking-[0.2em] transition-all pb-2 ${
                currentCategorySlug === "hand-showers"
                  ? "text-primary border-b-2 border-primary font-semibold"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Hand Showers
            </Link>
          </div>
        )}

        {(currentCategorySlug === "drainers" || currentCategorySlug === "shower-drainers" || currentCategorySlug === "tile-drainers") && (
          <div className="flex justify-center gap-8 mb-12 border-b border-outline-variant/10 pb-6">
            <Link
              href="/category/drainers"
              className={`font-label-md text-label-md uppercase tracking-[0.2em] transition-all pb-2 ${
                currentCategorySlug === "drainers"
                  ? "text-primary border-b-2 border-primary font-semibold"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              All Drainers
            </Link>
            <Link
              href="/category/shower-drainers"
              className={`font-label-md text-label-md uppercase tracking-[0.2em] transition-all pb-2 ${
                currentCategorySlug === "shower-drainers"
                  ? "text-primary border-b-2 border-primary font-semibold"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Shower Drainers
            </Link>
            <Link
              href="/category/tile-drainers"
              className={`font-label-md text-label-md uppercase tracking-[0.2em] transition-all pb-2 ${
                currentCategorySlug === "tile-drainers"
                  ? "text-primary border-b-2 border-primary font-semibold"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Tile Drainers
            </Link>
          </div>
        )}

        {/* Filters Controls Section */}
        <section className="mb-16 flex justify-end items-center gap-8 border-y border-outline-variant/10 py-8">
          {/* Sorter */}
          <div className="flex items-center gap-3 text-on-surface-variant">
            <span className="font-label-md text-label-md uppercase tracking-widest">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-surface-container border border-outline-variant/20 font-label-md text-label-md uppercase py-1.5 px-3 rounded text-on-surface focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="New Arrivals">New Arrivals</option>
              <option value="Price: Low to High">Price: Low to High</option>
              <option value="Price: High to Low">Price: High to Low</option>
            </select>
          </div>
        </section>

        {/* Product Grid display */}
        {filteredProducts.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-gutter mb-40">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        ) : (
          <section className="text-center py-32 mb-40 border border-outline-variant/10 rounded-lg bg-surface-container-lowest">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant/40 mb-4">
              inventory_2
            </span>
            <h3 className="font-headline-md text-headline-md text-secondary mb-2">
              Expanding Collection
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mx-auto">
              Our design office is currently updating details. Check back soon for new arrivals in {activeCategory.name}.
            </p>
          </section>
        )}

        {/* Brand Experience Bento Section */}
        <section className="mb-40 reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0">
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-2 gap-4 md:h-[600px]">
            <div className="md:col-span-2 md:row-span-2 glass-card p-8 md:p-12 flex flex-col justify-end min-h-[300px] md:min-h-0">
              <h4 className="font-headline-lg text-[28px] md:text-headline-lg mb-4 text-secondary leading-tight">
                Craftsmanship in Every Drop
              </h4>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Our engineering process integrates aerospace-grade precision with artisanal finishing to create bathroom components that endure for generations.
              </p>
            </div>
            
            <div className="md:col-span-2 relative overflow-hidden group rounded min-h-[200px] md:min-h-0">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFdINHbD9DY9zYEj6T9LRSuRk-vtJoWS-_4QzmbyEaI9jLwJBg2xC-04Wt4pysTUiU5Ds2qVKcdn5j-h1bKYshhkEH3RIo2nCJvdhf4LFVYTD0ENmqo9TjbVlijJ_uLHhCDjeWpZHVkbAPCpIFezIuPYPyKGNROJUQyGYl3hUidYvaA98p9Ucw8Qk640h_AC75QnqpWqiCcUdKV6m-wue-7zAbXnWA3piEzLBE8wym1-v_zbLjdoyVnJ7Q0KfPDS4yFEhJdina9bM_"
                alt="Workshop artisan polishing brass"
              />
              <div className="absolute inset-0 bg-background/40 p-8 flex items-end">
                <span className="font-label-md text-label-md uppercase tracking-widest text-on-surface font-semibold">
                  The Workshop
                </span>
              </div>
            </div>
            
            <div className="glass-card p-8 flex flex-col items-center justify-center text-center space-y-3 rounded">
              <span className="material-symbols-outlined text-[42px] text-primary">verified</span>
              <span className="font-label-md text-label-md uppercase tracking-widest font-semibold">
                Warranty
              </span>
            </div>
            
            <div className="glass-card p-8 flex flex-col items-center justify-center text-center space-y-3 rounded">
              <span className="material-symbols-outlined text-[42px] text-primary">eco</span>
              <span className="font-label-md text-label-md uppercase tracking-widest font-semibold">
                Eco-Flow Technology
              </span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
