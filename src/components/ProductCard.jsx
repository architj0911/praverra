import React from "react";
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <article className="group flex flex-col justify-between h-full bg-surface-container-low border border-outline-variant/10 hover:border-primary/20 rounded-lg p-6 transition-all duration-500 hover:bg-surface-container">
      <div>
        {/* Product Image Container with parallax/hover scale animations */}
        <div className="product-image-container relative aspect-[4/5] overflow-hidden mb-6 bg-surface-dim rounded flex items-center justify-center">
          <img
            className="max-h-[85%] max-w-[85%] object-contain transition-transform duration-1000 group-hover:scale-110"
            src={product.image}
            alt={product.name}
          />
          {/* Subtle overlay shading */}
          <div className="absolute inset-0 bg-background/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>

        {/* Header Details */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-headline-md text-[20px] md:text-headline-md text-on-surface line-clamp-1">
            {product.name}
          </h3>
          <span className="font-title-lg text-title-lg text-primary">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
        </div>

        {/* Short description */}
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 line-clamp-2 leading-relaxed">
          {product.tagline}
        </p>
      </div>

      {/* Action Button */}
      <Link
        className="inline-flex items-center gap-2 font-label-md text-label-md uppercase tracking-[0.2em] text-primary border-b border-transparent hover:border-primary pb-1 self-start transition-all"
        href={`/product/${product.id}`}
      >
        VIEW DETAILS
        <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1.5 duration-300">
          arrow_forward
        </span>
      </Link>
    </article>
  );
}
