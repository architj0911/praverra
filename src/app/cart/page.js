"use client";

import React, { useState, useEffect } from "react";
import { useRouter, redirect } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  redirect("/");
  const router = useRouter();
  const { cart, updateQuantity, removeFromCart, cartTotalPrice, user, clearCart } = useCart();

  // Shipping Form States
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pinCode, setPinCode] = useState("");

  // Payment states
  const [isProcessing, setIsProcessing] = useState(false);
  const [mockModalOpen, setMockModalOpen] = useState(false);
  const [activeMockOrderId, setActiveMockOrderId] = useState("");

  // Sync user details if logged in
  useEffect(() => {
    if (user) {
      setPhone(user.phone || "");
    }
  }, [user]);

  // Load Razorpay checkout script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!user) {
      router.push(`/auth?redirect=/cart`);
      return;
    }

    if (!name || !phone || !email || !address || !city || !stateName || !pinCode) {
      alert("Please fill in all shipping details.");
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Create order on the backend
      const res = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: cartTotalPrice }),
      });

      const orderData = await res.json();
      if (!orderData.success) {
        throw new Error(orderData.error || "Failed to initiate payment");
      }

      const { orderId, amount, currency, isMock, keyId } = orderData;

      const customerDetails = {
        name,
        phone,
        email,
        address,
        city,
        state: stateName,
        pinCode,
      };

      if (isMock) {
        // Open Mock Payment Modal Gateway
        setActiveMockOrderId(orderId);
        setMockModalOpen(true);
      } else {
        // Live Razorpay Widget Integration
        const options = {
          key: keyId,
          amount: amount,
          currency: currency,
          name: "Praverra Luxury Bathware",
          description: "Purchase Checkout",
          order_id: orderId,
          handler: async function (response) {
            // Verify payment
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                isMock: false,
                items: cart,
                amount: cartTotalPrice,
                customerDetails,
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              clearCart();
              router.push(`/checkout/success?id=${orderId}`);
            } else {
              alert("Payment verification failed. Please try again.");
            }
          },
          prefill: {
            name: name,
            email: email,
            contact: phone,
          },
          theme: {
            color: "#cdc5bc", // Tertiary champagne color
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      }
    } catch (err) {
      console.error(err);
      alert(err.message || "An error occurred during checkout.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSimulateSuccess = async () => {
    setMockModalOpen(false);
    setIsProcessing(true);

    try {
      const customerDetails = {
        name,
        phone,
        email,
        address,
        city,
        state: stateName,
        pinCode,
      };

      const verifyRes = await fetch("/api/razorpay/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpay_order_id: activeMockOrderId,
          isMock: true,
          items: cart,
          amount: cartTotalPrice,
          customerDetails,
        }),
      });

      const verifyData = await verifyRes.json();
      if (verifyData.success) {
        clearCart();
        router.push(`/checkout/success?id=${activeMockOrderId}`);
      } else {
        alert("Mock payment registration failed.");
      }
    } catch (err) {
      console.error(err);
      alert("Error finalizing order.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* MOCK PAYMENT OVERLAY MODAL */}
      {mockModalOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container border border-outline-variant/30 w-full max-w-md rounded-xl p-8 space-y-6 shadow-2xl relative animate-fade-in text-center">
            <div className="flex justify-center mb-2">
              <Link href="/" className="logo flex items-center">
                <img
                  src="/logo.png"
                  alt="Praverra Logo"
                  className="h-20 w-auto object-contain"
                  style={{
                    filter: "invert(1) brightness(1.5) contrast(3)",
                    mixBlendMode: "multiply",
                  }}
                />
              </Link>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-headline-md text-headline-md text-secondary">Razorpay Simulated Sandbox</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                You are paying a total of <strong className="text-secondary">₹{cartTotalPrice.toLocaleString("en-IN")}</strong>.
              </p>
              <p className="font-label-md text-[10px] text-primary uppercase tracking-widest">
                Order ID: {activeMockOrderId}
              </p>
            </div>

            <div className="border border-outline-variant/10 rounded p-4 text-left bg-surface-container-low text-[13px] text-on-surface-variant space-y-1">
              <p><strong>Merchant:</strong> Praverra Luxury Bathware</p>
              <p><strong>Customer:</strong> {name} ({phone})</p>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={handleSimulateSuccess}
                className="flex-1 bg-primary text-on-primary py-3 rounded font-label-md text-label-md uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all font-bold"
              >
                Simulate Success
              </button>
              <button
                onClick={() => setMockModalOpen(false)}
                className="flex-1 border border-error text-error py-3 rounded font-label-md text-label-md uppercase tracking-wider hover:bg-error/10 active:scale-95 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-grow pt-28 pb-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <h1 className="font-display-lg text-[32px] md:text-headline-lg text-secondary mb-12">
          Your Shopping Bag
        </h1>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            {/* LEFT COLUMN: CART ITEMS LIST */}
            <div className="lg:col-span-7 space-y-6">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.finish}`}
                  className="flex items-center gap-6 p-6 border border-outline-variant/10 rounded-lg bg-surface-container-low"
                >
                  {/* Image */}
                  <div className="w-20 h-20 bg-surface-dim rounded flex items-center justify-center shrink-0 border border-outline-variant/5">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="max-h-[85%] max-w-[85%] object-contain"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-grow space-y-1 min-w-0">
                    <h3 className="font-headline-md text-[18px] text-secondary truncate">
                      {item.product.name}
                    </h3>
                    <p className="font-label-md text-[11px] text-primary uppercase tracking-widest">
                      {item.finish}
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      ₹{item.product.price.toLocaleString("en-IN")}
                    </p>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center gap-3 border border-outline-variant/20 rounded p-1 bg-surface-container">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.finish, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-outline-variant/20 rounded text-on-surface-variant hover:text-primary"
                    >
                      <span className="material-symbols-outlined text-[18px]">remove</span>
                    </button>
                    <span className="font-label-md text-[14px] text-secondary w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.finish, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-outline-variant/20 rounded text-on-surface-variant hover:text-primary"
                    >
                      <span className="material-symbols-outlined text-[18px]">add</span>
                    </button>
                  </div>

                  {/* Item Subtotal & Delete */}
                  <div className="text-right space-y-2 shrink-0">
                    <p className="font-title-lg text-[16px] text-secondary">
                      ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.finish)}
                      className="text-on-surface-variant hover:text-error transition-colors flex items-center gap-1 ml-auto"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT COLUMN: SUMMARY & SHIPPING FORM */}
            <div className="lg:col-span-5 space-y-6">
              {/* Login Check Warning Banner */}
              {!user && (
                <div className="border border-error/20 bg-error-container/10 p-5 rounded-lg text-left space-y-3">
                  <div className="flex items-center gap-2 text-error">
                    <span className="material-symbols-outlined">info</span>
                    <p className="font-label-md text-label-md uppercase tracking-wider font-semibold">Authentication Required</p>
                  </div>
                  <p className="font-body-md text-[14px] text-on-surface-variant">
                    Please log in or register via OTP to activate the checkout payment button.
                  </p>
                  <Link
                    href="/auth?redirect=/cart"
                    className="inline-block bg-primary text-on-primary py-2 px-6 rounded font-label-md text-[11px] uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all font-semibold"
                  >
                    Login / Register
                  </Link>
                </div>
              )}

              {/* Summary and Form */}
              <div className="border border-outline-variant/10 rounded-lg p-8 bg-surface-container-low space-y-8">
                <h2 className="font-headline-md text-[22px] text-secondary border-b border-outline-variant/10 pb-4">
                  Checkout Summary
                </h2>

                <form onSubmit={handleCheckout} className="space-y-6">
                  {/* Shipping Address Inputs */}
                  <div className="space-y-4">
                    <span className="font-label-md text-label-md uppercase text-primary tracking-widest block mb-2">
                      Shipping Details
                    </span>
                    
                    <div className="space-y-1">
                      <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary text-body-md"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest">
                          Contact Phone
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Phone number"
                          className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary text-body-md"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="email@example.com"
                          className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary text-body-md"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest">
                        Street Address
                      </label>
                      <textarea
                        required
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Apartment, suite, unit, building, street, etc."
                        className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary text-body-md resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest">
                          City
                        </label>
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Mumbai"
                          className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary text-body-md"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest">
                          State
                        </label>
                        <input
                          type="text"
                          required
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          placeholder="Maharashtra"
                          className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary text-body-md"
                        />
                      </div>
                    </div>

                    <div className="space-y-1 w-1/2">
                      <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest">
                        Pin Code
                      </label>
                      <input
                        type="text"
                        required
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        placeholder="400001"
                        className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary text-body-md"
                      />
                    </div>
                  </div>

                  {/* Calculations breakdown */}
                  <div className="border-t border-outline-variant/10 pt-6 space-y-3">
                    <div className="flex justify-between text-[14px]">
                      <span className="text-on-surface-variant">Bag Subtotal</span>
                      <span className="text-secondary">₹{cartTotalPrice.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-[14px]">
                      <span className="text-on-surface-variant">Delivery Shipping</span>
                      <span className="text-primary uppercase text-[12px] tracking-wider">Free</span>
                    </div>
                    <div className="flex justify-between font-bold text-[18px] pt-3 border-t border-outline-variant/5">
                      <span className="text-secondary font-headline-md">Total</span>
                      <span className="text-secondary font-title-lg">₹{cartTotalPrice.toLocaleString("en-IN")}</span>
                    </div>
                  </div>

                  {/* Razorpay Button */}
                  <button
                    type="submit"
                    disabled={isProcessing || !user}
                    className="w-full bg-primary text-on-primary py-4 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-all duration-500 font-bold active:scale-95 disabled:opacity-40 disabled:hover:bg-primary disabled:hover:text-on-primary disabled:active:scale-100 flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <span className="animate-spin h-5 w-5 border-2 border-background border-t-transparent rounded-full"></span>
                        Processing...
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-[20px]">credit_card</span>
                        Pay with Razorpay
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-40 border border-outline-variant/10 rounded-lg bg-surface-container-low space-y-6">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant/40">shopping_bag</span>
            <h2 className="font-headline-lg text-headline-lg text-secondary">Your bag is empty</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mx-auto">
              Explore our collections of showers, health faucets, drainers, and accessories to add luxury to your bath.
            </p>
            <Link
              href="/category/showers"
              className="inline-block bg-primary text-on-primary py-4 px-10 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-white hover:text-background transition-colors duration-500"
            >
              Explore Collections
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
