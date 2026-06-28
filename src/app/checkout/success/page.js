"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id") || "order_unknown";
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow flex flex-col items-center justify-center py-40 px-margin-mobile text-center space-y-6">
        <span className="material-symbols-outlined text-6xl text-primary animate-pulse">
          check_circle
        </span>
        <h1 className="font-display-lg text-[32px] md:text-headline-lg text-secondary">
          Payment Successful
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mx-auto">
          Thank you for choosing Praverra Luxury Bathware. Your order has been placed successfully and sent to our Panipat office.
        </p>
        
        <div className="border border-outline-variant/15 rounded bg-surface-container-low p-6 space-y-2 text-left max-w-sm w-full text-[14px]">
          <p className="flex justify-between">
            <span className="text-on-surface-variant">Transaction Status</span>
            <span className="text-primary uppercase tracking-wider font-semibold text-[12px]">Paid</span>
          </p>
          <p className="flex justify-between">
            <span className="text-on-surface-variant">Order ID</span>
            <span className="text-white font-mono">{orderId}</span>
          </p>
          <p className="flex justify-between border-t border-outline-variant/10 pt-2 mt-2">
            <span className="text-on-surface-variant">Est. Delivery</span>
            <span className="text-white">7 - 10 Business Days</span>
          </p>
        </div>

        <div className="pt-6">
          <Link
            href="/"
            className="bg-primary text-on-primary py-4 px-10 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-white hover:text-background transition-colors duration-500 font-semibold"
          >
            Return to Home
          </Link>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <span className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></span>
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
