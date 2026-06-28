"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  // Setup reveal on scroll animation
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible", "opacity-100", "translate-y-0");
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  // Filter out a few featured products for the Showers row
  const featuredShowers = products.filter(p => p.category === "overhead-showers" || p.category === "hand-showers").slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* Hero Section */}
      <header className="relative h-screen w-full overflow-hidden flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/45 z-10"></div>
          <img
            className="w-full h-full object-cover hero-zoom"
            alt="Luxury bathroom showroom"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRT0S89cW49LXjFON7alIQwG7LGmf3EAYEi9YGx9zWL-HuClmso4oSGv6hT66bKsOtW6-1jOpCkIpISTM-Zu-R6sa_fub0yD-EmIcvFYek2A-Ld01AWMpSKShAQidqme-SmLqjFpcICVyNXqM3HV6jKYlNVfE-m59PeGjCEsma3aO_L6hF_na1pB7EzGIEjKW3Y5E-bBeY0S2OGH9dNgNcgsMASIGk6MF2kJ_ou1kXl8ySBKKIijw-Jn_75jsN1OGEyX72L3EkzFmU"
          />
        </div>
        
        <div className="relative z-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full text-left">
          <div className="max-w-2xl space-y-6">
            <span className="font-label-md text-label-md uppercase tracking-[0.25em] text-[#cdc5bc] block">
              Quiet Luxury
            </span>
            <h1 className="font-display-lg text-[44px] md:text-display-lg text-white leading-none">
              Designed for perfect flow
            </h1>
            <p className="font-body-lg text-body-lg text-[#e1e2e5] max-w-lg">
              Precision-engineered forms that transform daily washroom rituals into moments of sublime tranquility.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link 
                href="/category/showers"
                className="bg-white text-black hover:bg-black hover:text-white px-10 py-5 rounded font-label-md text-label-md uppercase tracking-widest transition-colors duration-500 text-center font-bold shadow-lg"
              >
                Explore Collection
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Prompt */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4">
          <span className="font-label-md text-[10px] uppercase tracking-widest text-on-surface-variant/60">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-tertiary/60 to-transparent"></div>
        </div>
      </header>

      {/* Main Sections */}
      <main className="space-y-[120px] pb-[120px]">
        {/* Featured Collections Section */}
        <section className="pt-[120px] px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0" id="collections">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 gap-4">
            <div>
              <h2 className="font-headline-lg text-[32px] md:text-headline-lg text-secondary">The Collection</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mt-3">
                Precision-engineered forms that transform daily rituals into moments of sublime tranquility.
              </p>
            </div>
            <Link 
              href="/category/showers"
              className="font-label-md text-label-md uppercase border-b border-primary pb-2 text-primary hover:opacity-70 transition-opacity"
            >
              View All Series
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter md:h-[650px]">
            {/* Primary Grid Card - Overhead Showers */}
            <Link 
              href="/category/overhead-showers"
              className="md:col-span-8 group relative overflow-hidden rounded bg-surface-container h-[400px] md:h-full block hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500"
            >
              <img
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGC9mLR1gfbgVJ3141dsXciwzOEsQHnM7pgLMmlDOAIH87xKQvdVxxOBBYGEatzJ8Nl4qQ3pXcw3gdhadEPWxKjRGm67IWnGgkSYQBttiX1G8PaAWkrKcQY5yBRcxDtFtxOoux4IKtoQjd7irb2qm8ggvi9jbiKA0GtJWsZ48A2a9RScoX0aLKk2YqQUdWTVgqvGYa5gN_KnDAp3bBSHdOFSYCcM47vhJ9VMROgSTe1CoDat5sjtutOUS6c7Rm8v8gumhrqhblmAjs"
                alt="Overhead Showers category"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent p-10 flex flex-col justify-end">
                <span className="font-label-md text-label-md uppercase tracking-widest text-tertiary mb-2">Series 01</span>
                <h3 className="font-headline-md text-headline-md text-secondary">Overhead Showers</h3>
              </div>
            </Link>

            {/* Split Grid Card - Showers & Accessories */}
            <div className="md:col-span-4 flex flex-col gap-gutter h-[500px] md:h-full">
              <Link 
                href="/category/hand-showers"
                className="flex-1 group relative overflow-hidden rounded bg-surface-container block hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500"
              >
                <img
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFdINHbD9DY9zYEj6T9LRSuRk-vtJoWS-_4QzmbyEaI9jLwJBg2xC-04Wt4pysTUiU5Ds2qVKcdn5j-h1bKYshhkEH3RIo2nCJvdhf4LFVYTD0ENmqo9TjbVlijJ_uLHhCDjeWpZHVkbAPCpIFezIuPYPyKGNROJUQyGYl3hUidYvaA98p9Ucw8Qk640h_AC75QnqpWqiCcUdKV6m-wue-7zAbXnWA3piEzLBE8wym1-v_zbLjdoyVnJ7Q0KfPDS4yFEhJdina9bM_"
                  alt="Hand Showers category"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent p-8 flex flex-col justify-end">
                  <h3 className="font-headline-md text-headline-md text-secondary">Hand Showers</h3>
                </div>
              </Link>

              <Link 
                href="/category/accessories"
                className="flex-1 group relative overflow-hidden rounded bg-surface-container block hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500"
              >
                <img
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBw1yWY2mBv6PywHeZ7LHTLVRL_hAVFJ22NTXMp2VFPV5d8mFWDXOLAyHbDUEfWdrHYIrKGP6xdM8ywf2PBE2YL7wSd6arKQCyiP3FeI6KTWzA6Z9g5C8jkKb1urNjO-qqkmo24OCogsuKwxjRNPQvNdHRz0BRG06As3WYuaW5xML63ECYz-8nMBqg2H9ayzdl_XqsSmhacpZp4wbA4wlNGz0Mh-Z6va5s01LL0ZEybW1L291wLJmFk1NH7t3ppSAGR51Yfe_9A7x1F"
                  alt="Accessories category"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent p-8 flex flex-col justify-end">
                  <h3 className="font-headline-md text-headline-md text-secondary">Accessories</h3>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* The Architecture of Water (Our Story Hero) */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden px-margin-mobile md:px-margin-desktop reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0" id="architecture">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover opacity-45"
              alt="Close up water cascading over basalt stone"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtIPYRvPiobpYPDWDF9t-SYDlACS56-jqGZ0_cTYRnyQl0SRZaSsAwlqlRlAe13D9eEOBg5xhDFcg009ECFaUvtabnDDH5HRfvkcUnLXh6oGV9b0yb7_X1QnFDiTkddhNzXTt_vJX3z9iygJP1AeDgoU1_chhtgLpc0uE7oIHosVAk84UEt8yoZ1jmzvjFJSGMo5XVO7E86MVyn3_-Zom-M4cq3aAFSBnVLk7sbqXAd6dvrYRRQX8WexDDksRBVfA62eIdi4I8H9a7"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
          </div>
          <div className="relative z-10 text-center max-w-4xl px-4 space-y-4">
            <span className="font-label-md text-label-md uppercase tracking-[0.3em] text-tertiary block">
              Est. 2026
            </span>
            <h2 className="font-display-lg text-[40px] md:text-[76px] leading-tight text-secondary">
              The Architecture of Water
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto italic">
              &ldquo;Water does not struggle; it flows. We believe your daily rituals should do the same.&rdquo;
            </p>
          </div>
        </section>

        {/* Editorial Quote Section */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-8 text-center reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0">
          <div className="max-w-4xl mx-auto space-y-4">
            <span className="font-display-lg text-[64px] leading-none text-tertiary/45 block select-none h-8">
              &ldquo;
            </span>
            <blockquote className="font-display-lg text-[22px] md:text-[32px] leading-relaxed text-secondary italic">
              We don&apos;t design for the bathroom. We design for the human being at their most vulnerable and honest moment.
            </blockquote>
          </div>
        </section>

        {/* Philosophy & Craftsmanship */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter items-center reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0" id="philosophy">
          <div className="md:col-span-5 space-y-6">
            <h3 className="font-label-md text-label-md uppercase tracking-widest text-primary">
              The Philosophy
            </h3>
            <h2 className="font-display-lg text-[32px] md:text-headline-lg text-secondary leading-tight">
              Quiet Luxury, <br />Loud Craftsmanship.
            </h2>
            <div className="space-y-4 text-on-surface-variant font-body-md text-body-md leading-relaxed">
              <p>
                Praverra began with a simple observation: the most profound moments of our day often happen in silence. The morning's first splash of water. The evening's final rinse. These are the hinges of our well-being.
              </p>
              <p>
                We saw an industry obsessed with ornamentation, often at the cost of the experience. We chose a different path—one where the metal serves the flow, and the design disappears into the ritual.
              </p>
            </div>
            <div className="pt-4">
              <Link 
                href="/category/showers"
                className="group flex items-center gap-4 text-primary font-label-md text-label-md uppercase tracking-widest hover:text-white transition-colors"
              >
                Explore Our Process
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <div className="aspect-[4/5] relative overflow-hidden rounded border border-outline-variant/10">
              <img
                className="w-full h-full object-cover grayscale opacity-75 hover:opacity-90 hover:grayscale-0 transition-all duration-1000"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBy8X0GrZuZ6gkYywstHOMty5Fin5Ifz3EG2pb20XH_ffE6AmRmxwxSrQ78BEybgCo5E2oBeW0roVbHg9pwjeQUEeDoxULNBvaLk0OhZrVtKRjWtnr_WOqP22o-7p2vdJS9eO9zvX_zwHfhpur7LJj3DDN-vJnn24-IVJ54ltUucYaAi6-C5_H_OGEMEcxVMsb8H1OTJJdcmEQtyiY3YLSCiueqydgSbDJxQEUy_9F-FcHWNyeu7bdsr6pyULPk4dCNPmxk2fzO-8zE"
                alt="Craftsmen hand polishing faucet"
              />
            </div>
            <p className="mt-4 font-label-md text-label-md text-on-surface-variant/60 italic text-right">
              Honed by hand to achieve absolute engineering perfection.
            </p>
          </div>
        </section>

        {/* Pillars of Flow */}
        <section className="py-[100px] bg-surface-container-lowest reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0" id="pillars">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-baseline gap-6">
              <h2 className="font-headline-lg text-[32px] md:text-headline-lg text-secondary">
                Our Pillars of Flow
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                Every Praverra piece is measured against four unwavering standards of excellence.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
              <div className="md:col-span-2">
                <div className="h-full p-8 bg-surface border border-outline-variant/10 hover:border-primary/30 transition-all duration-500 rounded">
                  <span className="material-symbols-outlined text-primary mb-6 text-4xl">waves</span>
                  <h4 className="font-title-lg text-title-lg mb-3 text-secondary">Laminar Precision</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    Our proprietary aerators deliver a crystal-clear, non-splashing stream that feels like silk against the skin.
                  </p>
                </div>
              </div>
              <div className="md:col-span-2">
                <div className="h-full p-8 bg-surface border border-outline-variant/10 hover:border-primary/30 transition-all duration-500 rounded">
                  <span className="material-symbols-outlined text-primary mb-6 text-4xl">architecture</span>
                  <h4 className="font-title-lg text-title-lg mb-3 text-secondary">Monolithic Design</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    We eliminate visible seams and unnecessary joints, creating fixtures that appear to be carved from a single block of metal.
                  </p>
                </div>
              </div>
              <div className="md:col-span-2">
                <div className="relative overflow-hidden aspect-video border border-outline-variant/10 rounded group">
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8Vl9_ueQ5QGCg9BR51vDCnV70XnFsL722EXts60p7rfJgslKJc5T-XOa8-3eP-hoHjFFfHVtuOujViP_MkzfIujxrspHotWl89jXyt9ZIaz__CxLaF_yzGkt8RBq1w6w-0Ge182mKB3gkQG-7Z587oS04zr8pmK-g_iZJ5PJHbGoJp_QuxSQR3t-MtKweRbhhLCjVfH-P8TXIZjZuXCEg79mK3nAG3y_htfet2xYBesrlnSdcYPt1e_Kc2mc9eahJ8BOaIW4j2NKq"
                    alt="Precision blueprinting"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-end p-10">
                    <h4 className="font-headline-md text-headline-md text-white">Tactile Feedback</h4>
                  </div>
                </div>
              </div>
              <div className="md:col-span-2">
                <div className="h-full p-8 bg-surface border border-outline-variant/10 hover:border-primary/30 transition-all duration-500 rounded">
                  <span className="material-symbols-outlined text-primary mb-6 text-4xl">eco</span>
                  <h4 className="font-title-lg text-title-lg mb-3 text-secondary">Invisible Efficiency</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    Sustainability without sacrifice. High-performance flow rates that use 35% less water through advanced micro-aerators.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* Featured Wellness Showers (Home) */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0">
          <div className="text-center mb-16 space-y-2">
            <h2 className="font-headline-lg text-[32px] md:text-headline-lg text-secondary">
              The Wellness Showers
            </h2>
            <div className="w-12 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {featuredShowers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Experience the Flow (Final CTA) */}
        <section className="relative h-[500px] flex items-center justify-center overflow-hidden reveal-on-scroll transition-all duration-1000 transform translate-y-6 opacity-0">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              alt="Luxury modern showroom at night"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA17QbLZ9frWACPRStkcLpY19aD3E9FyxxeJIw94BX-fBzGooTZLAJQ4V2rmgq-R6yDWTPe9SCslCS19Bx_7iALJVTm86_CPBXbX2DuxMKXcmqRLU1DPQyd93KCnvR210Ii94_no9ua0rid0NwhgIrncX59g3rZaf9OopM69SucZrYj9DjNOyViuI6dsu8cq5Qql2K30cCDRZ0NbNOa8dfpTKNA1_w0TXjtn5zkFXiQHdvfVES4Q4BBn-a9pED_MUoTnIFGMge9Kz8g"
            />
            <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]"></div>
          </div>
          <div className="relative z-10 text-center px-4 space-y-8">
            <h2 className="font-display-lg text-[32px] md:text-headline-lg mb-8 text-white">
              Experience the Flow
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                href="/category/showers"
                className="bg-white text-black hover:bg-black hover:text-white px-12 py-5 font-label-md text-label-md uppercase tracking-widest rounded transition-colors duration-500 text-center font-bold shadow-lg"
              >
                View Collections
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
