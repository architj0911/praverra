"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, redirect } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

function OrdersContent() {
  const router = useRouter();
  const { user } = useCart();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`/api/user/orders?phone=${encodeURIComponent(user.phone)}`);
        const data = await res.json();
        
        if (data.success) {
          setOrders(data.orders);
        } else {
          setError(data.error || "Failed to load orders");
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
        setError("Unable to connect to server. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  // Helper to determine active status steps
  const steps = ["Pending", "Processing", "Shipped", "Delivered"];
  
  const getStepStatus = (currentStatus, stepName) => {
    const currentIndex = steps.indexOf(currentStatus || "Pending");
    const stepIndex = steps.indexOf(stepName);
    
    if (stepIndex < currentIndex) return "completed";
    if (stepIndex === currentIndex) return "active";
    return "upcoming";
  };

  // If user is not logged in
  if (!user) {
    return (
      <div className="w-full max-w-2xl mx-auto border border-outline-variant/10 rounded-xl p-8 md:p-12 bg-surface-container-low glass-card text-center space-y-8 animate-fade-in">
        <div className="flex justify-center">
          <span className="material-symbols-outlined text-6xl text-primary animate-pulse">receipt_long</span>
        </div>
        
        <div className="space-y-3">
          <h2 className="font-headline-lg text-[28px] md:text-[36px] text-secondary">
            Track Your Order
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto leading-relaxed">
            Please log in with your phone number to access, view, and track your active e-commerce orders.
          </p>
        </div>

        <div className="pt-4">
          <Link
            href="/auth?redirect=/orders"
            className="inline-block bg-primary text-on-primary py-4 px-10 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-white hover:text-background transition-all duration-500 font-bold active:scale-95 shadow-lg"
          >
            Authenticate with OTP
          </Link>
        </div>
      </div>
    );
  }

  // Loading state
  if (loading) {
    return (
      <div className="text-center py-20 space-y-4">
        <span className="animate-spin inline-block h-10 w-10 border-4 border-primary border-t-transparent rounded-full"></span>
        <p className="font-body-md text-on-surface-variant tracking-wider uppercase text-[12px]">
          Retrieving order records...
        </p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="w-full max-w-md mx-auto border border-error/20 bg-error-container/5 rounded-lg p-8 text-center space-y-6">
        <span className="material-symbols-outlined text-error text-5xl">warning</span>
        <h3 className="font-headline-md text-[20px] text-error">Failed to Load Orders</h3>
        <p className="font-body-md text-[14px] text-on-surface-variant">{error}</p>
        <button
          onClick={() => router.refresh()}
          className="border border-outline text-secondary py-2.5 px-6 rounded font-label-md text-[11px] uppercase tracking-widest hover:bg-primary/5 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Empty orders state
  if (orders.length === 0) {
    return (
      <div className="w-full max-w-3xl mx-auto border border-outline-variant/10 rounded-xl p-12 bg-surface-container-low text-center space-y-6">
        <span className="material-symbols-outlined text-6xl text-on-surface-variant/40">shopping_bag</span>
        <h2 className="font-headline-lg text-headline-lg text-secondary">No Orders Found</h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
          We couldn't find any orders placed under the phone number <strong className="text-secondary">+{user.phone}</strong>.
        </p>
        <div className="pt-4">
          <Link
            href="/category/showers"
            className="inline-block bg-primary text-on-primary py-4 px-8 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-secondary transition-colors duration-500 font-bold"
          >
            Explore Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 max-w-4xl mx-auto">
      {/* Sub Header info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-outline-variant/15 pb-6 gap-4">
        <div>
          <h2 className="font-headline-md text-[24px] text-secondary">
            Order Status Registry
          </h2>
          <p className="font-body-md text-[13px] text-on-surface-variant mt-1">
            Registered Phone: <strong className="text-secondary">+{user.phone}</strong>
          </p>
        </div>
        <span className="bg-surface-container-high border border-outline-variant/20 py-2 px-4 rounded text-[11px] font-label-md text-primary uppercase tracking-widest">
          {orders.length} {orders.length === 1 ? "Order" : "Orders"} Found
        </span>
      </div>

      {/* Orders List */}
      <div className="space-y-10">
        {orders.map((order) => (
          <div
            key={order.orderId}
            className="border border-outline-variant/10 rounded-xl bg-surface-container-low glass-card overflow-hidden shadow-xl"
          >
            {/* Order Card Header */}
            <div className="bg-surface-container-high/40 border-b border-outline-variant/10 px-6 md:px-8 py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <p className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest">Order Reference</p>
                <h3 className="font-title-lg text-[16px] text-secondary font-mono mt-0.5 tracking-wider">
                  {order.orderId}
                </h3>
                <p className="text-[11px] text-on-surface-variant/75 mt-1 font-body-md">
                  Placed on {new Date(order.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </p>
              </div>

              <div className="text-left md:text-right">
                <p className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest">Grand Total</p>
                <h3 className="font-headline-md text-[20px] text-tertiary mt-0.5">
                  ₹{Number(order.amount).toLocaleString("en-IN")}
                </h3>
                <span className="inline-block mt-1.5 text-[9px] font-label-md uppercase tracking-wider bg-primary/10 text-primary py-0.5 px-2 rounded border border-primary/20">
                  Razorpay Verified
                </span>
              </div>
            </div>

            {/* Visual Progress Timeline */}
            <div className="p-6 md:p-8 border-b border-outline-variant/5">
              <p className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest mb-8">Delivery Progress</p>
              
              <div className="relative flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 sm:gap-0 max-w-2xl mx-auto py-2">
                {/* Connecting Line (Desktop) */}
                <div className="hidden sm:block absolute left-4 right-4 top-[15px] h-0.5 bg-outline-variant/30 z-0">
                  <div
                    className="h-full bg-tertiary transition-all duration-700"
                    style={{
                      width: 
                        order.status === "Pending" ? "0%" :
                        order.status === "Processing" ? "33.3%" :
                        order.status === "Shipped" ? "66.6%" : "100%"
                    }}
                  />
                </div>

                {/* Connecting Line (Mobile) */}
                <div className="sm:hidden absolute left-[15px] top-4 bottom-4 w-0.5 bg-outline-variant/30 z-0">
                  <div
                    className="w-full bg-tertiary transition-all duration-700"
                    style={{
                      height: 
                        order.status === "Pending" ? "0%" :
                        order.status === "Processing" ? "33.3%" :
                        order.status === "Shipped" ? "66.6%" : "100%"
                    }}
                  />
                </div>

                {/* Timeline Nodes */}
                {steps.map((step, idx) => {
                  const status = getStepStatus(order.status, step);
                  
                  return (
                    <div key={step} className="relative z-10 flex sm:flex-col items-center gap-4 sm:gap-2 text-left sm:text-center">
                      {/* Circle node */}
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-500 ${
                          status === "completed"
                            ? "bg-tertiary border-tertiary text-on-tertiary"
                            : status === "active"
                            ? "bg-background border-tertiary text-tertiary ring-4 ring-tertiary/20"
                            : "bg-surface-container border-outline-variant text-on-surface-variant/40"
                        }`}
                      >
                        {status === "completed" ? (
                          <span className="material-symbols-outlined text-[16px] font-bold">check</span>
                        ) : (
                          <span className="text-[11px] font-bold font-mono">{idx + 1}</span>
                        )}
                      </div>

                      {/* Label details */}
                      <div>
                        <p className={`font-label-md text-[11px] uppercase tracking-wider ${
                          status === "active" ? "text-tertiary font-bold" : "text-on-surface-variant/75"
                        }`}>
                          {step}
                        </p>
                        {status === "active" && (
                          <span className="block text-[9px] text-primary tracking-widest uppercase mt-0.5 animate-pulse">
                            Current Stage
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Items Breakdown */}
            <div className="p-6 md:p-8 border-b border-outline-variant/5">
              <h4 className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest mb-6">
                Ordered Products
              </h4>

              <div className="divide-y divide-outline-variant/10">
                {order.items && order.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="py-4 first:pt-0 last:pb-0 flex items-center gap-6">
                    {/* Thumbnail */}
                    <div className="w-16 h-16 bg-surface-dim rounded flex items-center justify-center shrink-0 border border-outline-variant/5">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="max-h-[85%] max-w-[85%] object-contain"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-grow min-w-0">
                      <h5 className="font-headline-md text-[16px] text-secondary truncate">
                        {item.product.name}
                      </h5>
                      <div className="flex gap-4 mt-1 text-[11px] text-on-surface-variant">
                        <span>Finish: <strong className="text-secondary uppercase font-label-md text-[10px] tracking-wider">{item.finish}</strong></span>
                        <span>•</span>
                        <span>Qty: <strong className="text-secondary">{item.quantity}</strong></span>
                      </div>
                    </div>

                    {/* Price calculation */}
                    <div className="text-right shrink-0">
                      <p className="font-body-md text-[14px] text-secondary">
                        ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                      <span className="text-[11px] text-on-surface-variant/60">
                        ₹{item.product.price.toLocaleString("en-IN")} each
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address Recap */}
            <div className="bg-surface-container-high/15 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest mb-3">
                  Delivery Address
                </h4>
                <div className="font-body-md text-[13px] text-on-surface-variant/90 space-y-1 leading-relaxed">
                  <p className="font-semibold text-secondary">{order.customer.name}</p>
                  <p>{order.customer.address}</p>
                  <p>{order.customer.city}, {order.customer.state} - {order.customer.pinCode}</p>
                </div>
              </div>

              <div>
                <h4 className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest mb-3">
                  Contact Details
                </h4>
                <div className="font-body-md text-[13px] text-on-surface-variant/90 space-y-1">
                  <p>Email: <span className="text-secondary font-mono">{order.customer.email}</span></p>
                  <p>Phone: <span className="text-secondary font-mono">+{order.customer.phone}</span></p>
                  <p className="text-[11px] text-on-surface-variant/60 italic mt-2">
                    Payment Reference: {order.paymentId}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function UserOrdersPage() {
  redirect("/");
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="text-center mb-12 space-y-2">
          <span className="font-label-md text-label-md uppercase tracking-[0.25em] text-primary block">
            Customer Dashboard
          </span>
          <h1 className="font-display-lg text-[36px] md:text-headline-lg text-secondary">
            Your Orders
          </h1>
          <div className="w-12 h-[1px] bg-primary mx-auto"></div>
        </div>

        <Suspense
          fallback={
            <div className="text-center py-20">
              <span className="animate-spin inline-block h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></span>
            </div>
          }
        >
          <OrdersContent />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
