"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    // Simulate small delay
    setTimeout(() => {
      if (username === "admin" && password === "admin123") {
        // Authenticate admin session
        localStorage.setItem("praverra_admin_auth", "true");
        router.push("/admin/dashboard");
      } else {
        setErrorMsg("Invalid username or password");
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow flex items-center justify-center py-40 px-margin-mobile">
        <div className="w-full max-w-md border border-outline-variant/10 rounded-xl p-8 bg-surface-container-low glass-card space-y-8 relative overflow-hidden">
          
          {/* Top colored indicator */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-error/30 via-error to-error/30"></div>

          {/* Heading */}
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-1">
              <span className="material-symbols-outlined text-[36px] text-primary">shield_person</span>
            </div>
            <h2 className="font-headline-lg text-[26px] text-secondary">
              Admin Portal
            </h2>
            <p className="font-body-md text-[13px] text-on-surface-variant">
              Enter your credentials to access the order receiving panel.
            </p>
          </div>

          {/* Error Message banner */}
          {errorMsg && (
            <div className="p-4 border border-error/20 bg-error-container/10 text-error text-[13px] rounded flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">error</span>
              <p className="font-body-md">{errorMsg}</p>
            </div>
          )}

          {/* Credentials Helper tooltip */}
          <div className="p-4 border border-outline-variant/20 bg-surface-container rounded text-[13px] text-on-surface-variant text-left space-y-1.5 font-mono">
            <p className="text-[11px] font-bold font-label-md uppercase tracking-wider text-primary">Developer Credentials</p>
            <p><strong>Username:</strong> admin</p>
            <p><strong>Password:</strong> admin123</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-1 text-left">
                <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
                />
              </div>

              <div className="space-y-1 text-left">
                <label className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest block">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-surface-container border border-outline-variant/20 rounded p-3 text-on-surface placeholder:text-on-surface-variant/30 focus:outline-none focus:border-primary text-body-md"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-on-primary py-4 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-white hover:text-background transition-all duration-500 font-bold active:scale-95 disabled:opacity-40 disabled:hover:bg-primary disabled:hover:text-on-primary disabled:active:scale-100 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <span className="animate-spin h-5 w-5 border-2 border-background border-t-transparent rounded-full"></span>
                  Logging in...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[20px]">vpn_key</span>
                  Authorize
                </>
              )}
            </button>
          </form>

        </div>
      </main>

      <Footer />
    </div>
  );
}
