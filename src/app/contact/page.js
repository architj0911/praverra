"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !email || !subject || !message) {
      alert("Please fill in all details.");
      return;
    }

    setIsSubmitting(true);

    // Format message for WhatsApp
    const whatsappMessage = 
      `*New Inquiry for Praverra Luxury Bathware*\n\n` +
      `• *Name:* ${name}\n` +
      `• *Phone:* ${phone}\n` +
      `• *Email:* ${email}\n` +
      `• *Subject:* ${subject}\n\n` +
      `*Message:*\n${message}`;

    // Direct WhatsApp API Link (Official Format)
    const whatsappUrl = `https://api.whatsapp.com/send?phone=919817509817&text=${encodeURIComponent(whatsappMessage)}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Title block */}
        <div className="text-center mb-16 space-y-2">
          <span className="font-label-md text-label-md uppercase tracking-[0.25em] text-primary block">
            Get In Touch
          </span>
          <h1 className="font-display-lg text-[36px] md:text-headline-lg text-secondary">
            Contact Praverra
          </h1>
          <div className="w-12 h-[1px] bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
          {/* LEFT: Contact Information Panel */}
          <div className="lg:col-span-5 border border-outline-variant/10 rounded-xl p-8 md:p-10 bg-surface-container-low flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <h2 className="font-headline-md text-[24px] text-secondary">
                Client Relations
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Whether you are specifying for a private residence or architectural project, our client relations team provides dedicated support throughout your design journey.
              </p>
            </div>

            {/* Direct Details */}
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-primary text-[28px] shrink-0">mail</span>
                <div>
                  <h4 className="font-label-md text-[11px] text-on-surface-variant/50 uppercase tracking-wider">Email Inquiry</h4>
                  <p className="font-body-md text-secondary font-mono mt-1">info@praverra.in</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-primary text-[28px] shrink-0">phone_iphone</span>
                <div>
                  <h4 className="font-label-md text-[11px] text-on-surface-variant/50 uppercase tracking-wider">WhatsApp & Call Support</h4>
                  <p className="font-body-md text-secondary font-mono mt-1">+91 98175 09817</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-primary text-[28px] shrink-0">location_on</span>
                <div>
                  <h4 className="font-label-md text-[11px] text-on-surface-variant/50 uppercase tracking-wider">Office Headquarters</h4>
                  <p className="font-body-md text-secondary mt-1 leading-relaxed">
                    Panipat, Haryana<br />
                    India
                  </p>
                </div>
              </div>
            </div>

            {/* Timings */}
            <div className="border-t border-outline-variant/10 pt-6">
              <h4 className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Operating Hours</h4>
              <p className="font-body-md text-[13px] text-on-surface-variant/80">Monday &ndash; Saturday: 9:00 AM &ndash; 6:00 PM IST</p>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="lg:col-span-7 border border-outline-variant/10 rounded-xl p-8 md:p-10 bg-surface-container-low glass-card relative flex flex-col justify-center">
            {/* Design indicator */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary/20 via-primary to-primary/20"></div>

            {isSubmitted ? (
              <div className="text-center py-10 space-y-6 animate-fade-in">
                <span className="material-symbols-outlined text-6xl text-primary">chat</span>
                <div className="space-y-2">
                  <h3 className="font-headline-md text-[24px] text-secondary">Inquiry Form Dispatched</h3>
                  <p className="font-body-md text-[14px] text-on-surface-variant max-w-sm mx-auto leading-relaxed">
                    We have launched WhatsApp to transmit your message directly to our desk at <strong className="text-secondary">+91 98175 09817</strong>.
                  </p>
                </div>
                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={() => {
                      setName("");
                      setPhone("");
                      setEmail("");
                      setSubject("");
                      setMessage("");
                      setIsSubmitted(false);
                    }}
                    className="border border-outline text-secondary hover:bg-primary/5 py-3 px-8 rounded font-label-md text-[11px] uppercase tracking-widest transition-colors font-semibold"
                  >
                    Send Another Message
                  </button>
                  <Link
                    href="/"
                    className="bg-primary text-on-primary py-3 px-8 rounded font-label-md text-[11px] uppercase tracking-widest hover:bg-secondary transition-colors font-semibold"
                  >
                    Return Home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-headline-md text-[22px] text-secondary border-b border-outline-variant/10 pb-4 mb-2">
                  Inquiry Form
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                      Contact Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 99999 99999"
                      className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Project Specification, Catalog Request"
                      className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your design specifications or query in detail..."
                    className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-on-primary py-4 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-all duration-500 font-bold active:scale-95 disabled:opacity-40 disabled:hover:bg-primary disabled:hover:text-on-primary flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin h-5 w-5 border-2 border-background border-t-transparent rounded-full"></span>
                      Routing to WhatsApp...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[20px]">chat</span>
                      Send Message (WhatsApp)
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
