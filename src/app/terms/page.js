import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Title Block */}
        <div className="text-center mb-16 space-y-2">
          <span className="font-label-md text-label-md uppercase tracking-[0.25em] text-primary block">
            Client Agreement
          </span>
          <h1 className="font-display-lg text-[36px] md:text-headline-lg text-secondary">
            Terms of Service
          </h1>
          <div className="w-12 h-[1px] bg-primary mx-auto"></div>
        </div>

        {/* Content Panel */}
        <div className="max-w-3xl mx-auto border border-outline-variant/10 rounded-xl p-8 md:p-12 bg-surface-container-low glass-card space-y-8">
          
          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">1. Terms of Engagement</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              By accessing, browsing, or completing a transaction on the Praverra Luxury Bathware online portal, you agree to comply with and be bound by these Terms of Service. These terms govern all purchases made through our e-commerce checkout.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">2. E-Commerce Purchases & Pricing</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              All transactions are subject to inventory availability and payment validation. Prices displayed on individual catalog entries are in Indian Rupees (INR) and are inclusive of standard local levies unless noted otherwise. We reserve the right to revise catalog prices or cancel orders in cases of obvious layout pricing errors or stock depletion.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">3. Delivery & Shipping Logistics</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Praverra operates strictly as a digital e-commerce distributor based out of **Panipat, Haryana, India**.
            </p>
            <ul className="list-disc pl-6 space-y-2 font-body-md text-body-md text-on-surface-variant">
              <li>Orders are dispatched within 48 business hours following Razorpay payment confirmation.</li>
              <li>Standard delivery across India takes between 5 to 7 business days depending on carrier schedules and transit distance.</li>
              <li>Free delivery is provided for all transactions unless special expedited air freight is requested.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">4. Return & Cancellation Policy</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Clients may request order cancellation prior to dispatch. For items delivered with manufacturing defects, customers must notify us at <span className="text-white font-mono">info@praverra.in</span> with visual proof within 72 hours of delivery. Once verified, refunds will be credited back to the original source account via Razorpay within 5 to 7 business days.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">5. Legal Jurisdiction</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              These terms are governed by and construed in accordance with the laws of India. Any legal actions or disputes arising from transactions conducted on this platform shall be subject to the exclusive jurisdiction of the competent courts located in <strong className="text-white">Panipat, Haryana, India</strong>.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
