"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams, redirect } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabaseClient";

function AuthFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  // States
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [fullName, setFullName] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); // 1 = Sign In/Register, 2 = Verify Code, 3 = Complete Profile
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const validateIndianPhone = (phoneNum) => {
    const clean = phoneNum.replace(/[^0-9]/g, ""); // strip non-numeric
    if (clean.length === 10) {
      return /^[6-9]\d{9}$/.test(clean);
    }
    if (clean.length === 12 && clean.startsWith("91")) {
      return /^[6-9]\d{9}$/.test(clean.substring(2));
    }
    return false;
  };

  // Check auth state on mount
  useEffect(() => {
    // Check if user session already exists
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single();
        
        if (!profile || !profile.phone_number) {
          setStep(3); // Go to complete profile
          setEmail(session.user.email);
        } else {
          router.push(redirect);
        }
      }
    });

    // Listen for auth events
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single();
        
        if (!profile || !profile.phone_number) {
          setStep(3);
          setEmail(session.user.email);
        } else {
          router.push(redirect);
        }
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, [router, redirect]);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address");
      return;
    }
    if (!phone || !validateIndianPhone(phone)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");

    try {
      const cleanPhone = phone.replace(/[^0-9]/g, "");
      const formattedPhone = cleanPhone.length === 12 ? "+" + cleanPhone : "+91" + cleanPhone;

      const { error } = await supabase.auth.signInWithOtp({
        email: email.toLowerCase().trim(),
        options: {
          data: {
            phone_number: formattedPhone,
          }
        }
      });

      if (error) throw error;
      setStep(2);
    } catch (err) {
      setErrorMsg(err.message || "Failed to send verification code");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      setErrorMsg("Please enter the 6-digit verification code");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");

    try {
      const { data: { session }, error } = await supabase.auth.verifyOtp({
        email: email.toLowerCase().trim(),
        token: otp.trim(),
        type: "email"
      });

      if (error) throw error;

      if (session?.user) {
        const cleanPhone = phone.replace(/[^0-9]/g, "");
        const formattedPhone = cleanPhone.length === 12 ? "+" + cleanPhone : "+91" + cleanPhone;

        // Upsert user into profiles database
        const { error: profileError } = await supabase
          .from("profiles")
          .upsert({
            id: session.user.id,
            email: session.user.email,
            phone_number: formattedPhone,
            full_name: session.user.user_metadata?.full_name || email.split("@")[0],
            updated_at: new Date().toISOString()
          });

        if (profileError) {
          console.error("Failed to save user profile:", profileError);
        }

        router.push(redirect);
        router.refresh();
      }
    } catch (err) {
      setErrorMsg(err.message || "Incorrect verification code. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth?redirect=${encodeURIComponent(redirect)}`
        }
      });
      if (error) throw error;
    } catch (err) {
      setErrorMsg(err.message || "Google sign-in failed. Please try again.");
      setIsLoading(false);
    }
  };

  const handleCompleteProfile = async (e) => {
    e.preventDefault();
    if (!fullName || fullName.trim().length < 3) {
      setErrorMsg("Please enter your full name (minimum 3 characters)");
      return;
    }
    if (!phone || !validateIndianPhone(phone)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        throw new Error("No active authentication session found.");
      }

      const cleanPhone = phone.replace(/[^0-9]/g, "");
      const formattedPhone = cleanPhone.length === 12 ? "+" + cleanPhone : "+91" + cleanPhone;

      const { error } = await supabase
        .from("profiles")
        .upsert({
          id: session.user.id,
          email: session.user.email,
          phone_number: formattedPhone,
          full_name: fullName.trim(),
          avatar_url: session.user.user_metadata?.avatar_url || "",
          updated_at: new Date().toISOString()
        });

      if (error) throw error;

      router.push(redirect);
      router.refresh();
    } catch (err) {
      setErrorMsg(err.message || "Failed to update profile details.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md border border-outline-variant/10 rounded-xl p-8 bg-surface-container-low glass-card space-y-8 relative overflow-hidden">
      
      {/* Design separator accent */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary/30 via-primary to-primary/30"></div>

      {/* Form Headers */}
      <div className="text-center space-y-2">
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
        <h2 className="font-headline-lg text-[26px] text-secondary">
          {step === 1 ? "Customer Registry" : step === 2 ? "Verify Code" : "Complete Profile"}
        </h2>
        <p className="font-body-md text-[13px] text-on-surface-variant leading-relaxed">
          {step === 1 
            ? "Enter your email address and phone number to sign in or create your Praverra account."
            : step === 2
            ? `We sent a verification code to ${email}. Please check your inbox.`
            : "Please fill in your contact information to finalize your registry profile."}
        </p>
      </div>

      {/* Error Message Alert */}
      {errorMsg && (
        <div className="p-4 border border-error/20 bg-error-container/10 text-error text-[13px] rounded flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">error</span>
          <p className="font-body-md">{errorMsg}</p>
        </div>
      )}

      {/* STEP 1: Registration Form */}
      {step === 1 && (
        <div className="space-y-6">
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div className="space-y-2 text-left">
              <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@praverra.in"
                className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
              />
            </div>

            <div className="space-y-2 text-left">
              <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                Phone Number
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

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-on-primary py-4 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-all duration-500 font-bold active:scale-95 disabled:opacity-40 disabled:hover:bg-primary disabled:hover:text-on-primary disabled:active:scale-100 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <span className="animate-spin h-5 w-5 border-2 border-background border-t-transparent rounded-full"></span>
                  Requesting Code...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[20px]">send</span>
                  Request Verification Code
                </>
              )}
            </button>
          </form>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-outline-variant/15"></div>
            <span className="flex-shrink mx-4 text-on-surface-variant/60 font-label-md text-[10px] uppercase tracking-wider">or</span>
            <div className="flex-grow border-t border-outline-variant/15"></div>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full border border-outline hover:bg-primary/5 text-secondary py-3.5 px-6 rounded font-label-md text-label-md uppercase tracking-widest transition-all duration-300 font-bold flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            {/* Google Vector Icon */}
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
        </div>
      )}

      {/* STEP 2: Verify Code Form */}
      {step === 2 && (
        <form onSubmit={handleVerifyOtp} className="space-y-6">
          <div className="space-y-2 text-left">
            <div className="flex justify-between items-baseline">
              <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                6-Digit Code
              </label>
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setErrorMsg("");
                }}
                className="text-[11px] font-label-md uppercase text-primary tracking-wider hover:underline bg-transparent border-0 cursor-pointer"
              >
                Change details
              </button>
            </div>
            
            <input
              type="text"
              required
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              placeholder="123456"
              className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-center text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-headline-md font-mono tracking-[0.2em]"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-on-primary py-4 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-all duration-500 font-bold active:scale-95 disabled:opacity-40 disabled:hover:bg-primary disabled:hover:text-on-primary disabled:active:scale-100 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <span className="animate-spin h-5 w-5 border-2 border-background border-t-transparent rounded-full"></span>
                Verifying...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">verified_user</span>
                Verify & Login
              </>
            )}
          </button>
        </form>
      )}

      {/* STEP 3: Complete Profile Form */}
      {step === 3 && (
        <form onSubmit={handleCompleteProfile} className="space-y-6">
          <div className="space-y-2 text-left">
            <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
              Full Name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your Full Name"
              className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
            />
          </div>

          <div className="space-y-2 text-left">
            <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
              Phone Number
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

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-on-primary py-4 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-all duration-500 font-bold active:scale-95 disabled:opacity-40 disabled:hover:bg-primary disabled:hover:text-on-primary disabled:active:scale-100 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <span className="animate-spin h-5 w-5 border-2 border-background border-t-transparent rounded-full"></span>
                Saving Profile...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">save</span>
                Complete Profile Setup
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

export default function AuthPage() {
  redirect("/");
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-grow flex items-center justify-center py-40 px-margin-mobile">
        <Suspense
          fallback={
            <div className="w-full max-w-md border border-outline-variant/10 rounded-xl p-8 bg-surface-container-low glass-card text-center">
              <span className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></span>
            </div>
          }
        >
          <AuthFormContent />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
