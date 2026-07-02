import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Title Block */}
        <div className="text-center mb-16 space-y-2">
          <span className="font-label-md text-label-md uppercase tracking-[0.25em] text-primary block">
            Legal Statement
          </span>
          <h1 className="font-display-lg text-[36px] md:text-headline-lg text-secondary">
            Privacy Policy
          </h1>
          <div className="w-12 h-[1px] bg-primary mx-auto"></div>
        </div>

        {/* Content Panel */}
        <div className="max-w-3xl mx-auto border border-outline-variant/10 rounded-xl p-8 md:p-12 bg-surface-container-low glass-card space-y-8">
          
          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">1. Information Collection</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              At Praverra Luxury Bathware, we collect essential client details to facilitate your transaction and shipment logistics. This includes your name, email address, physical shipping address, and contact phone number provided during account registration or checkout.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">2. OTP Registry Usage</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              We leverage simulated or carrier-based SMS OTP verification services strictly to establish authenticated user sessions. This mechanism protects your cart details, billing summaries, and order history from unauthorized access. We do not sell or lease customer contact lists to third-party telemarketers.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">3. Transactional Security</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              All payment transactions are initialized and finalized through the **Razorpay Payment Gateway**. Praverra does not process, store, or receive credit card numbers, CVV codes, net banking passwords, or UPI pins on our local database servers. All transmission is encrypted via secure sockets layer (SSL/TLS) mechanisms handled by Razorpay.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">4. Cookies and State Persistence</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Our website uses browser `localStorage` utilities to remember your active shopping bag contents and login session tokens. This ensures a seamless, frictionless transition when browsing between dynamic collections and checkout forms.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-headline-md text-[22px] text-secondary">5. Client Rights and Erasure</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              If you wish to query, modify, or permanently remove your registry profiles and transaction log records from our server storage arrays, please contact our legal team at <a href="mailto:info@praverra.in" className="text-white font-mono hover:underline">info@praverra.in</a>. We will execute data erasure logs within 48 business hours.
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-outline-variant/10">
            <h2 className="font-headline-md text-[22px] text-secondary">6. Legal Contact</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              For any privacy inquiries or to query data usage rights, please contact our legal team directly at <a href="mailto:info@praverra.in" className="text-white font-mono hover:underline">info@praverra.in</a>.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
