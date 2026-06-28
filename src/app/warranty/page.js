import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function WarrantyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Title Block */}
        <div className="text-center mb-16 space-y-2">
          <span className="font-label-md text-label-md uppercase tracking-[0.25em] text-primary block">
            Quality Assurance
          </span>
          <h1 className="font-display-lg text-[36px] md:text-headline-lg text-secondary">
            Warranty Details
          </h1>
          <div className="w-12 h-[1px] bg-primary mx-auto"></div>
        </div>

        {/* Content Panel */}
        <div className="max-w-3xl mx-auto border border-outline-variant/10 rounded-xl p-8 md:p-12 bg-surface-container-low glass-card space-y-10">
          
          {/* Intro quote */}
          <p className="font-body-lg text-body-lg text-white italic leading-relaxed text-center border-b border-outline-variant/10 pb-8">
            &ldquo;We design and engineer fixtures to endure. Every Praverra bathware piece represents our uncompromising dedication to form, function, and longevity.&rdquo;
          </p>

          {/* Section 1: Warranty Policy */}
          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">1. Warranty Policy</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Praverra Luxury Bathware warrants that our products are free from structural defects in casting, materials, and workmanship under normal residential installation and usage conditions. This warranty applies exclusively to the original purchaser.
            </p>
          </div>

          {/* Section 2: Coverage by Product Category */}
          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">2. Warranty Coverage by Category</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Our products are covered under the following specific warranty terms:
            </p>
            <div className="space-y-6 pt-2">
              <div className="border-l-2 border-primary pl-4 py-1 space-y-1">
                <h3 className="font-title-lg text-white font-bold text-[16px]">Overhead Showers & Health Faucets</h3>
                <span className="inline-block bg-primary/10 text-primary border border-primary/20 text-[11px] font-label-md uppercase tracking-wider px-2 py-0.5 rounded mb-2">
                  1-Year Leakage Warranty
                </span>
                <p className="font-body-md text-[13px] text-on-surface-variant leading-relaxed">
                  Covers leakages, cartridge malfunctions, and internal seal failures. Guarantees absolute drip-free utility under standard municipal and household water pressures.
                </p>
              </div>

              <div className="border-l-2 border-primary pl-4 py-1 space-y-1">
                <h3 className="font-title-lg text-white font-bold text-[16px]">Shower Drainers (Linear and Square)</h3>
                <span className="inline-block bg-primary/10 text-primary border border-primary/20 text-[11px] font-label-md uppercase tracking-wider px-2 py-0.5 rounded mb-2">
                  3-Year Rusting Warranty
                </span>
                <p className="font-body-md text-[13px] text-on-surface-variant leading-relaxed">
                  Covers structural integrity and guarantees against rusting or corrosion of the marine-grade 304 stainless steel casting under all domestic water conditions.
                </p>
              </div>

              <div className="border-l-2 border-primary pl-4 py-1 space-y-1">
                <h3 className="font-title-lg text-white font-bold text-[16px]">Hand Showers & Bath Accessories</h3>
                <span className="inline-block bg-primary/10 text-primary border border-primary/20 text-[11px] font-label-md uppercase tracking-wider px-2 py-0.5 rounded mb-2">
                  1-Year Standard Warranty
                </span>
                <p className="font-body-md text-[13px] text-on-surface-variant leading-relaxed">
                  Covers manufacturing defects, structural failures, and component malfunctions under normal care.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Exclusions */}
          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">3. Limitations & Exclusions</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              This warranty does not cover issues resulting from factors beyond our production control. Exclusions include:
            </p>
            <ul className="list-disc pl-6 space-y-2 font-body-md text-body-md text-on-surface-variant">
              <li>
                <strong className="text-white">Abrasive Cleaning:</strong> Damage caused by harsh chemicals, acids, bleach, or cleaning materials containing abrasives (which erode specialized plating layers).
              </li>
              <li>
                <strong className="text-white">Water Quality:</strong> Mineral deposit build-ups or hard water calcification issues (we recommend installing inline softeners).
              </li>
              <li>
                <strong className="text-white">Improper Installation:</strong> Damage incurred during installation or modification by uncertified plumbing personnel.
              </li>
              <li>
                <strong className="text-white">Wear & Tear:</strong> Peeling, scratching, fading, or discoloration arising from normal daily usage, abrasion, or aging of the surface finish.
              </li>
            </ul>
          </div>

          {/* Section 4: Care and Cleaning Guides */}
          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">4. Finish Care Instructions</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              To preserve the exquisite finishes of your fixtures, clean only with a soft damp cloth and mild liquid dish soap. Buff dry with a clean microfiber cloth immediately after rinsing. Never use abrasive sponges or acidic cleaners.
            </p>
          </div>

          {/* Section 5: Claims Process */}
          <div className="border-t border-outline-variant/10 pt-8 space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">5. Claim Submission</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              To submit a claim, contact our client relations team with your original invoice receipt reference:
            </p>
            <div className="bg-surface-container rounded-lg p-6 space-y-2 border border-outline-variant/5 text-[14px]">
              <p className="font-body-md text-on-surface-variant">
                <strong>Email:</strong> <span className="text-white font-mono">info@praverra.in</span>
              </p>
              <p className="font-body-md text-on-surface-variant">
                <strong>WhatsApp Service:</strong> <span className="text-white font-mono">+91 98175 09817</span>
              </p>
              <p className="font-body-md text-on-surface-variant/80 italic mt-2">
                *Please attach clear video clips or photos depicting the issue for swift catalog assessment.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
