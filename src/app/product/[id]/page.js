"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id;

  // Find product details
  const product = products.find(p => p.id === productId);

  // Curated recommendations (prioritizing same category)
  const recommendations = products
    .filter(p => p.id !== productId)
    .sort((a, b) => {
      if (a.category === product?.category && b.category !== product?.category) return -1;
      if (a.category !== product?.category && b.category === product?.category) return 1;
      return 0;
    })
    .slice(0, 3);

  // States
  const [selectedFinish, setSelectedFinish] = useState("");
  const [selectedSize, setSelectedSize] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [reviewEmail, setReviewEmail] = useState("");

  // Reviews States
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [canReview, setCanReview] = useState(false);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  // Review Form States
  const [reviewRating, setReviewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewName, setReviewName] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewError, setReviewError] = useState("");

  const fetchReviews = async () => {
    if (!productId) return;
    try {
      setReviewsLoading(true);
      const res = await fetch(`/api/reviews?productId=${productId}`);
      const data = await res.json();
      
      if (data.success) {
        setReviews(data.reviews);
        setAverageRating(data.averageRating);
        setTotalCount(data.totalCount);
        setCanReview(true);
      }
    } catch (err) {
      console.error("Error retrieving reviews:", err);
    } finally {
      setReviewsLoading(false);
    }
  };

  useEffect(() => {
    if (product) {
      if (product.finishes && product.finishes.length > 0) {
        setSelectedFinish(product.finishes[0]);
      }
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      } else {
        setSelectedSize(null);
      }
      setActiveImage(product.image);
    }
  }, [product]);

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
  }, [productId]);

  // Load reviews on mount
  useEffect(() => {
    fetchReviews();
  }, [productId]);

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center py-40">
          <h2 className="font-headline-lg text-headline-lg text-secondary mb-4">Product Not Found</h2>
          <Link href="/category/showers" className="text-primary hover:underline">
            Back to Collections
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const handleEnquiry = () => {
    const sizeInfo = selectedSize ? `\n• *Size:* ${selectedSize.size}` : "";
    const priceValue = selectedSize ? selectedSize.price : product.price;
    const mrpInfo = selectedSize ? ` (MRP: ₹${selectedSize.mrp.toLocaleString("en-IN")})` : "";
    const finishInfo = selectedFinish ? `\n• *Finish:* ${selectedFinish}` : "";

    const whatsappMessage = `*Praverra Catalogue Inquiry*\n\n` +
      `I would like to enquire about the following product:\n` +
      `• *Product:* ${product.name}${finishInfo}${sizeInfo}\n` +
      `• *Price:* ₹${priceValue.toLocaleString("en-IN")}${mrpInfo}\n\n` +
      `Please provide availability and delivery timelines.`;
    
    const whatsappUrl = `https://api.whatsapp.com/send?phone=919817509817&text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewEmail.trim() || !reviewName.trim()) {
      setReviewError("Please provide your name and email.");
      return;
    }
    if (!reviewTitle.trim() || !reviewComment.trim()) {
      setReviewError("Please fill out all required fields.");
      return;
    }

    setIsSubmittingReview(true);
    setReviewError("");

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          rating: reviewRating,
          title: reviewTitle,
          comment: reviewComment,
          email: reviewEmail,
          name: reviewName
        })
      });

      const data = await res.json();
      if (res.ok) {
        setReviewSuccess(true);
        setReviewTitle("");
        setReviewComment("");
        setReviewName("");
        setReviewEmail("");
        fetchReviews(); // Refresh rating metrics
      } else {
        setReviewError(data.error || "Failed to submit review.");
      }
    } catch (err) {
      console.error("Failed to post review:", err);
      setReviewError("Failed to submit review due to connection issues.");
    } finally {
      setIsSubmittingReview(false);
    }
  };

  // Helper to render star rating SVGs
  const renderStars = (ratingValue, size = "w-4 h-4") => {
    return (
      <div className="flex gap-0.5 text-tertiary">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`${size} fill-current ${
              star <= Math.round(ratingValue) ? "opacity-100" : "opacity-25"
            }`}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />



      <main className="pt-32">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex flex-col md:flex-row items-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto gap-gutter py-12 md:py-0 hero-gradient">
          {/* Details */}
          <div className="w-full md:w-1/2 z-10 space-y-8">
            <div className="space-y-4">
              <span className="font-label-md text-label-md uppercase tracking-[0.3em] text-primary flex items-center gap-3">
                Signature Collection
                {totalCount > 0 && (
                  <span className="flex items-center gap-1.5 border-l border-outline-variant/35 pl-3">
                    {renderStars(averageRating)}
                    <span className="text-[11px] font-sans text-on-surface-variant/80 font-normal">
                      ({averageRating})
                    </span>
                  </span>
                )}
              </span>
              <h1 className="font-display-lg text-[44px] md:text-display-lg leading-tight italic text-secondary">
                {product.name}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Finishes Selection */}
            {product.finishes && product.finishes.length > 1 && (
              <div className="space-y-3">
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest block">
                  Finish Options
                </span>
                <div className="flex flex-wrap gap-4">
                  {product.finishes.map(f => (
                    <button
                      key={f}
                      onClick={() => setSelectedFinish(f)}
                      className={`px-5 py-2.5 rounded font-label-md text-[11px] uppercase tracking-widest border transition-all ${
                        selectedFinish === f
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-outline-variant/30 text-on-surface-variant hover:border-outline-variant hover:text-on-surface"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Variants Selection */}
            {product.colorVariants && product.colorVariants.length > 0 && (
              <div className="space-y-3">
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest block">
                  Color Options
                </span>
                <div className="flex flex-wrap gap-4">
                  {product.colorVariants.map(variant => (
                    <Link
                      key={variant.id}
                      href={`/product/${variant.id}`}
                      className={`flex items-center gap-2.5 px-5 py-2.5 rounded border transition-all ${
                        product.id === variant.id
                          ? "border-primary bg-primary/10 text-primary font-bold"
                          : "border-outline-variant/30 text-on-surface-variant hover:border-outline-variant hover:text-on-surface"
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full border border-white/20 ${variant.colorClass}`} />
                      <span className="font-label-md text-[11px] uppercase tracking-widest">{variant.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-3 pt-2">
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest block">
                  Select Size
                </span>
                <div className="flex flex-wrap gap-4">
                  {product.sizes.map(s => (
                    <button
                      key={s.size}
                      onClick={() => setSelectedSize(s)}
                      className={`px-5 py-2.5 rounded font-label-md text-[11px] uppercase tracking-widest border transition-all ${
                        selectedSize?.size === s.size
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-outline-variant/30 text-on-surface-variant hover:border-outline-variant hover:text-on-surface"
                      }`}
                    >
                      {s.size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 flex flex-col gap-6">
              <div className="flex items-baseline gap-4 flex-wrap">
                <span className="font-headline-md text-headline-md text-secondary">
                  ₹{(selectedSize ? selectedSize.price : product.price).toLocaleString("en-IN")}
                </span>
                {(() => {
                  const priceVal = selectedSize ? selectedSize.price : product.price;
                  const mrpVal = selectedSize ? selectedSize.mrp : product.mrp;
                  if (mrpVal && mrpVal > priceVal) {
                    const discount = Math.round(((mrpVal - priceVal) / mrpVal) * 100);
                    return (
                      <div className="flex items-center gap-3">
                        <span className="font-body-md text-body-md text-on-surface-variant line-through">
                          ₹{mrpVal.toLocaleString("en-IN")}
                        </span>
                        <span className="text-[13px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded border border-primary/20">
                          {discount}% OFF
                        </span>
                      </div>
                    );
                  }
                  return null;
                })()}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleEnquiry}
                  className="bg-primary text-on-primary px-12 py-4.5 font-label-md text-label-md uppercase tracking-widest rounded hover:bg-white hover:text-background transition-all duration-500 active:scale-95 text-center font-bold shadow-lg shadow-primary/10 flex items-center justify-center gap-3.5"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.62.962 3.21 1.48 4.887 1.481 5.389 0 9.774-4.381 9.778-9.77.002-2.611-1.013-5.067-2.859-6.915C16.558 2.1 14.106.903 11.997.903c-5.392 0-9.777 4.381-9.782 9.771-.001 1.77.473 3.398 1.38 4.966l-.992 3.62 3.73-.974zm13.115-6.735c-.328-.164-1.942-.958-2.242-1.069-.3-.11-.519-.164-.737.164-.219.329-.848 1.069-1.039 1.288-.19.219-.382.246-.71.082-.328-.164-1.386-.511-2.64-1.63-1.002-.895-1.678-2.001-1.875-2.33-.197-.329-.021-.507.143-.67.147-.146.328-.382.492-.575.164-.19.219-.328.328-.547.11-.219.055-.411-.027-.575-.082-.164-.737-1.778-1.011-2.435-.267-.641-.539-.553-.737-.563-.19-.01-.41-.012-.628-.012-.219 0-.575.082-.875.411-.3.329-1.148 1.123-1.148 2.738 0 1.615 1.175 3.178 1.339 3.397.164.219 2.31 3.528 5.596 4.945.781.337 1.39.539 1.866.69.784.249 1.498.214 2.062.129.629-.094 1.942-.794 2.215-1.533.274-.739.274-1.37.19-1.503-.082-.132-.3-.219-.628-.382z"/>
                  </svg>
                  Enquire via WhatsApp
                </button>
              </div>
            </div>
          </div>

          {/* Product Image Panel */}
          <div className="w-full md:w-1/2 flex flex-col justify-center items-center relative py-16 md:py-24 rounded-lg">
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent md:hidden"></div>
            <img
              src={activeImage || product.image}
              alt={product.name}
              className="w-full h-auto object-contain max-h-[50vh] drop-shadow-[0_20px_50px_rgba(193,199,205,0.06)]"
            />
            {product.images && product.images.length > 0 && (
              <div className="flex flex-wrap justify-center gap-3 mt-8 px-4 z-10">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-16 h-16 rounded border bg-transparent p-1 overflow-hidden transition-all ${
                      activeImage === img
                        ? "border-primary scale-105 shadow-md animate-pulse"
                        : "border-outline-variant/35 opacity-70 hover:opacity-100 hover:border-outline-variant"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Craftsmanship Section */}
        {product.craftsmanshipImage && (
          <section className="pt-32 pb-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
              <div className="md:col-span-7 relative group">
                <div className="absolute -inset-2 border border-primary/10 rounded group-hover:border-primary/30 transition-all duration-700"></div>
                <img
                  src={product.craftsmanshipImage}
                  alt="Exquisite Craftsmanship Details"
                  className="w-full h-auto rounded relative z-10 grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl"
                />
              </div>
              
              <div className="md:col-span-5 space-y-6 md:pl-12">
                <h2 className="font-headline-lg text-[32px] md:text-headline-lg leading-tight text-secondary">
                  Exquisite Craftsmanship
                </h2>
                <div className="w-12 h-px bg-primary"></div>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Each component is forged from premium low-lead brass/steel alloys, meticulously hand-polished to a flawless mirror finish before undergoing our multi-layer chemical deposition process.
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  The finish guarantees an enduring, anti-microbial luster that resists tarnish and water scaling, keeping its flawless quality for years of daily use.
                </p>
                
                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div>
                    <span className="font-label-md text-label-md text-primary uppercase block mb-2">Material Core</span>
                    <span className="font-body-md text-body-md text-secondary">{product.specs.Material || "Refined Brass"}</span>
                  </div>
                  <div>
                    <span className="font-label-md text-label-md text-primary uppercase block mb-2">Plating Finish</span>
                    <span className="font-body-md text-body-md text-secondary">{selectedFinish}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}



        {/* Features Bento Grid */}
        <section className="pt-16 pb-32 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter h-auto md:h-[600px]">
            {/* Sustainability Card */}
            <div className="md:col-span-2 bg-surface-container rounded-xl p-10 flex flex-col justify-end border border-outline-variant/10 hover:border-primary/20 transition-all duration-500 group">
              <span className="material-symbols-outlined text-primary text-4xl mb-6 transition-transform group-hover:scale-110 duration-300">eco</span>
              <h3 className="font-headline-md text-headline-md mb-4 text-secondary">Sustainability</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {product.bento.sustainability}
              </p>
            </div>
            
             {/* Product Warranty */}
             <div className="md:col-span-1 bg-surface-container-high rounded-xl p-10 flex flex-col justify-between border border-outline-variant/10 group">
               <span className="material-symbols-outlined text-primary text-4xl transition-transform group-hover:rotate-12 duration-300">verified</span>
               <div className="space-y-2">
                 <h3 className="font-title-lg text-title-lg text-secondary">{product.finishGuarantee || "Product Warranty"}</h3>
                 <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                   {product.bento.finish}
                 </p>
               </div>
             </div>
            
            {/* Perfect Balance */}
            <div className="md:col-span-1 bg-surface-container-highest rounded-xl p-10 flex flex-col justify-between border border-outline-variant/10 group">
              <span className="material-symbols-outlined text-primary text-4xl transition-transform group-hover:-translate-y-1.5 duration-300">architecture</span>
              <div className="space-y-2">
                <h3 className="font-title-lg text-title-lg text-secondary">Perfect Balance</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {product.bento.balance}
                </p>
              </div>
            </div>
            
            {/* The Story */}
            <div className="md:col-span-2 md:row-span-1 bg-tertiary-container rounded-xl p-10 flex items-center gap-8 border border-outline-variant/10">
              <div className="flex-1">
                <h3 className="font-headline-md text-headline-md mb-4 text-secondary">The {product.name} Story</h3>
                <p className="font-body-md text-body-md text-on-tertiary-container leading-relaxed">
                  {product.bento.story}
                </p>
              </div>
              <span className="material-symbols-outlined text-tertiary text-6xl hidden sm:block">auto_awesome</span>
            </div>
          </div>
        </section>

        {/* Recommended Products Section */}
        {recommendations.length > 0 && (
          <section className="py-24 border-t border-outline-variant/10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0">
            <div className="space-y-12">
              <div className="text-center space-y-3">
                <span className="font-label-md text-label-md uppercase tracking-[0.25em] text-primary block">
                  Curated Additions
                </span>
                <h2 className="font-display-lg text-[32px] md:text-[40px] text-secondary">
                  Recommended Collections
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                {recommendations.map((rec) => (
                  <Link
                    key={rec.id}
                    href={`/product/${rec.id}`}
                    className="group flex flex-col bg-surface-container/30 border border-outline-variant/10 hover:border-primary/20 transition-all duration-500 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] bg-surface-container-lowest flex items-center justify-center p-8 overflow-hidden relative border-b border-outline-variant/5">
                      <img
                        src={rec.image}
                        alt={rec.name}
                        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex-grow flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <span className="font-label-md text-[10px] uppercase tracking-widest text-primary/75">
                          {rec.category.replace("-", " ")}
                        </span>
                        <h3 className="font-title-lg text-title-lg text-secondary group-hover:text-primary transition-colors">
                          {rec.name}
                        </h3>
                        <p className="font-body-md text-body-md text-on-surface-variant/80 line-clamp-2 leading-relaxed">
                          {rec.tagline}
                        </p>
                      </div>
                      <div className="flex items-baseline gap-2 pt-2 flex-wrap">
                        <span className="font-headline-sm text-headline-sm text-secondary">
                          ₹{rec.price.toLocaleString("en-IN")}
                        </span>
                        {rec.mrp && rec.mrp > rec.price && (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] text-on-surface-variant/70 line-through">
                              ₹{rec.mrp.toLocaleString("en-IN")}
                            </span>
                            <span className="text-[11px] font-bold text-primary">
                              {Math.round(((rec.mrp - rec.price) / rec.mrp) * 100)}% OFF
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Customer Reviews Section */}
        <section className="py-24 bg-surface-container-lowest border-t border-outline-variant/15" id="reviews">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto space-y-16">
            
            {/* Reviews Header block */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-8 border-b border-outline-variant/10">
              <div className="space-y-3">
                <span className="font-label-md text-label-md uppercase tracking-[0.25em] text-primary block">
                  Customer Experience
                </span>
                <h2 className="font-display-lg text-[32px] md:text-[40px] text-secondary">
                  Product Reviews
                </h2>
                <div className="flex items-center gap-3">
                  {renderStars(averageRating, "w-5 h-5")}
                  <span className="font-headline-md text-[18px] text-secondary">
                    {averageRating > 0 ? `${averageRating} out of 5` : "No ratings yet"}
                  </span>
                  <span className="font-body-md text-on-surface-variant/80 text-[14px]">
                    ({totalCount} verified {totalCount === 1 ? "review" : "reviews"})
                  </span>
                </div>
              </div>


            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
              {/* LEFT COLUMN: REVIEWS LIST */}
              <div className="lg:col-span-7 space-y-6">
                {reviewsLoading ? (
                  <div className="text-center py-12 space-y-3">
                    <span className="animate-spin inline-block h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></span>
                    <p className="font-body-md text-on-surface-variant text-[12px] uppercase tracking-wider">Loading reviews...</p>
                  </div>
                ) : reviews.length > 0 ? (
                  <div className="space-y-6">
                    {reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="border border-outline-variant/10 rounded-lg p-6 bg-surface-container-low space-y-4 shadow"
                      >
                        {/* Rating & User Details */}
                        <div className="flex justify-between items-start">
                          <div className="space-y-1 text-left">
                            <div className="flex items-center gap-3">
                              <span className="font-title-lg text-[15px] font-bold text-secondary">
                                {rev.userName}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[9px] font-label-md uppercase tracking-wider bg-primary/10 text-primary py-0.5 px-2 rounded border border-primary/20">
                                <span className="material-symbols-outlined text-[12px]">verified</span>
                                Verified Buyer
                              </span>
                            </div>
                            <span className="block text-[11px] text-on-surface-variant/60 font-body-md">
                              Reviewed on {new Date(rev.createdAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                              })}
                            </span>
                          </div>
                          {renderStars(rev.rating, "w-4 h-4")}
                        </div>

                        {/* Title & Comment */}
                        <div className="space-y-2 text-left">
                          <h4 className="font-headline-md text-[18px] text-secondary">
                            &ldquo;{rev.title}&rdquo;
                          </h4>
                          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                            {rev.comment}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="border border-outline-variant/10 rounded-lg py-16 text-center bg-surface-container-low text-on-surface-variant space-y-4">
                    <span className="material-symbols-outlined text-4xl text-on-surface-variant/30">rate_review</span>
                    <p className="font-body-md text-body-md max-w-xs mx-auto leading-relaxed">
                      No customer reviews exist for this product. Be the first verified buyer to share your experience!
                    </p>
                  </div>
                )}
              </div>

              {/* RIGHT COLUMN: REVIEW FORM WRAPPER */}
              <div className="lg:col-span-5">
                {!reviewSuccess && (
                  <div className="border border-outline-variant/10 rounded-lg p-6 md:p-8 bg-surface-container-low glass-card space-y-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary/30 via-primary to-primary/30"></div>
                    
                    <h3 className="font-headline-md text-[22px] text-secondary border-b border-outline-variant/10 pb-4">
                      Write a Review
                    </h3>

                    {reviewError && (
                      <div className="p-4 border border-error/20 bg-error-container/10 text-error text-[12px] rounded flex items-center gap-2">
                        <span className="material-symbols-outlined text-[18px]">error</span>
                        <p className="font-body-md">{reviewError}</p>
                      </div>
                    )}

                    <form onSubmit={handleReviewSubmit} className="space-y-6 text-left">
                      {/* Rating selection stars */}
                      <div className="space-y-2">
                        <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                          Rating Score
                        </label>
                        <div className="flex gap-2 items-center">
                          {[1, 2, 3, 4, 5].map((starIdx) => {
                            const isActive = hoverRating > 0 ? starIdx <= hoverRating : starIdx <= reviewRating;
                            return (
                              <button
                                type="button"
                                key={starIdx}
                                onMouseEnter={() => setHoverRating(starIdx)}
                                onMouseLeave={() => setHoverRating(0)}
                                onClick={() => setReviewRating(starIdx)}
                                className="text-tertiary focus:outline-none transition-transform hover:scale-110 active:scale-95"
                              >
                                <svg
                                  className={`w-8 h-8 fill-current ${
                                    isActive ? "opacity-100" : "opacity-25"
                                  }`}
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                </svg>
                              </button>
                            );
                          })}
                          <span className="font-label-md text-[12px] font-bold text-secondary uppercase ml-2">
                            {reviewRating === 5 ? "Excellent" :
                             reviewRating === 4 ? "Very Good" :
                             reviewRating === 3 ? "Good" :
                             reviewRating === 2 ? "Fair" : "Poor"}
                          </span>
                        </div>
                      </div>

                      {/* Display name */}
                      <div className="space-y-1">
                        <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={reviewName}
                          onChange={(e) => setReviewName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
                        />
                      </div>

                      {/* Email address */}
                      <div className="space-y-1">
                        <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={reviewEmail}
                          onChange={(e) => setReviewEmail(e.target.value)}
                          placeholder="email@example.com"
                          className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
                        />
                      </div>

                      {/* Title */}
                      <div className="space-y-1">
                        <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                          Review Headline
                        </label>
                        <input
                          type="text"
                          required
                          value={reviewTitle}
                          onChange={(e) => setReviewTitle(e.target.value)}
                          placeholder="e.g. Stunning aesthetics and performance"
                          className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
                        />
                      </div>

                      {/* Comment */}
                      <div className="space-y-1">
                        <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                          Detailed Comment
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Describe your user experience in detail (plating, flow, ergonomics)..."
                          className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmittingReview}
                        className="w-full bg-primary text-on-primary py-4 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-white hover:text-background transition-all duration-500 font-bold active:scale-95 disabled:opacity-40 disabled:hover:bg-primary disabled:hover:text-on-primary flex items-center justify-center gap-2"
                      >
                        {isSubmittingReview ? (
                          <>
                            <span className="animate-spin h-5 w-5 border-2 border-background border-t-transparent rounded-full"></span>
                            Submitting...
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined text-[20px]">rate_review</span>
                            Publish Review
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                )}

                {/* Success Card block */}
                {reviewSuccess && (
                  <div className="border border-primary/20 bg-primary/5 p-8 rounded-lg text-center space-y-5 animate-fade-in shadow-xl">
                    <span className="material-symbols-outlined text-primary text-5xl">check_circle</span>
                    <div className="space-y-2">
                      <h4 className="font-headline-md text-[20px] text-secondary">Review Registered</h4>
                      <p className="font-body-md text-[13px] text-on-surface-variant leading-relaxed max-w-xs mx-auto">
                        Thank you for your feedback! Your product review has been published immediately.
                      </p>
                    </div>
                    <button
                      onClick={() => setReviewSuccess(false)}
                      className="border border-outline-variant text-white py-2.5 px-6 rounded font-label-md text-[10px] uppercase tracking-widest hover:bg-white/10 active:scale-95 transition-all font-semibold"
                    >
                      Write Another Review
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
