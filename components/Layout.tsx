"use client";

import React from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div
      className="min-h-screen text-white"
      style={{ background: "linear-gradient(160deg, #1a0a2e 0%, #16082a 50%, #0d0f2b 100%)" }}
    >
      {/* ── Navbar ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
        style={{
          background: "rgba(18, 7, 36, 0.88)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex items-center gap-2">
          <span style={{ color: "#e879a0", fontSize: "1.1rem" }}>✦</span>
          <span className="font-bold text-white text-sm tracking-wide">Crystal Gem Archives</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Characters", "Powers", "Fusions", "Episodes"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.65)" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#fff")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.65)")}
            >
              {item}
            </a>
          ))}
        </div>

        <button
          className="px-5 py-2 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: "linear-gradient(135deg, #e879a0 0%, #be185d 100%)" }}
        >
          Sign In
        </button>
      </nav>

      {/* ── Hero ── */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-36 pb-24 relative overflow-hidden">
        {/* Glow blobs */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "10%", left: "20%", width: "500px", height: "500px",
            background: "radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            top: "20%", right: "15%", width: "400px", height: "400px",
            background: "radial-gradient(circle, rgba(232,121,160,0.18) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />

        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs tracking-widest uppercase mb-7"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <span style={{ color: "#e879a0" }}>✦</span>
          The Ultimate Fan Guide
          <span style={{ color: "#e879a0" }}>✦</span>
        </div>

        {/* Title */}
        <h1
          className="font-black text-6xl md:text-7xl leading-[1.05] mb-5"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          <span className="text-white">Crystal Gem</span>
          <br />
          <span
            style={{
              background: "linear-gradient(90deg, #fb923c 0%, #ec4899 60%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Archives
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base leading-relaxed max-w-md mb-10" style={{ color: "rgba(255,255,255,0.5)" }}>
          Your complete guide to the world of Steven Universe — characters, gem powers, fusions, and every
          episode. Save your favorites, leave reviews, and explore Beach City! 🌊
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-3 mb-16 flex-wrap justify-center">
          <button
            className="px-7 py-3 rounded-full font-semibold text-sm text-white transition-all hover:scale-105 hover:opacity-95"
            style={{ background: "linear-gradient(135deg, #e879a0 0%, #be185d 100%)" }}
          >
            ✦ Explore Characters
          </button>
          <button
            className="px-7 py-3 rounded-full font-semibold text-sm text-white/75 transition-all hover:bg-white/10"
            style={{ border: "1px solid rgba(255,255,255,0.2)" }}
          >
            ▶ Watch Guide
          </button>
        </div>

        {/* Gradient orb */}
        <div
          className="w-52 h-52 rounded-full flex items-center justify-center"
          style={{
            background: "conic-gradient(from 0deg, #f97316, #ec4899, #a855f7, #06b6d4, #22c55e, #84cc16, #f97316)",
            boxShadow: "0 0 80px rgba(168,85,247,0.4), 0 0 40px rgba(236,72,153,0.3)",
          }}
        >
          <div
            className="w-40 h-40 rounded-full flex items-center justify-center text-5xl"
            style={{ background: "rgba(255,255,255,0.18)", backdropFilter: "blur(6px)" }}
          >
            ⭐
          </div>
        </div>
      </section>

      {/* ── Sections ── */}
      <main className="max-w-6xl mx-auto px-4 md:px-8">{children}</main>

      {/* ── Footer CTA ── */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 pb-12 mt-16">
        <div
          className="rounded-2xl p-12 text-center"
          style={{ background: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #9333ea 100%)" }}
        >
          <h2 className="font-black text-3xl md:text-4xl mb-3">Ready to Build This in Next.js? 🚀</h2>
          <p className="text-white/65 text-sm mb-8 max-w-md mx-auto leading-relaxed">
            This guide connects to Supabase for user favorites, comments, and real-time data. Sign up to save
            your Crystal Gem journey!
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <button
              className="px-6 py-3 rounded-full font-semibold text-sm text-white transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #f97316 0%, #ec4899 100%)" }}
            >
              ⭐ Create Account
            </button>
            <button
              className="px-6 py-3 rounded-full font-semibold text-sm text-white/75 transition-all hover:bg-white/10"
              style={{ border: "1px solid rgba(255,255,255,0.25)" }}
            >
              📋 View Next.js Setup Guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
