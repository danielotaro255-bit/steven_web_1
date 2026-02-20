"use client";

export default function HeroSection() {
  return (
    <section style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      padding: "130px 24px 80px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Purple glow */}
      <div style={{
        position: "absolute", top: "8%", left: "20%",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)",
        filter: "blur(72px)", pointerEvents: "none",
      }} />
      {/* Pink glow */}
      <div style={{
        position: "absolute", top: "18%", right: "16%",
        width: 380, height: 380, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(232,121,160,0.18) 0%, transparent 70%)",
        filter: "blur(72px)", pointerEvents: "none",
      }} />

      {/* Badge */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "6px 18px", borderRadius: 99,
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.13)",
        color: "rgba(255,255,255,0.52)",
        fontSize: 11, letterSpacing: "0.12em",
        textTransform: "uppercase", marginBottom: 28,
      }}>
        <span style={{ color: "#e879a0" }}>✦</span>
        The Ultimate Fan Guide
        <span style={{ color: "#e879a0" }}>✦</span>
      </div>

      {/* Title */}
      <h1 style={{
        fontFamily: "Georgia, serif",
        fontWeight: 900,
        fontSize: "clamp(48px, 7vw, 76px)",
        lineHeight: 1.06,
        margin: "0 0 20px",
        letterSpacing: "-0.01em",
      }}>
        <span style={{ color: "#ffffff" }}>Crystal Gem</span>
        <br />
        <span style={{
          background: "linear-gradient(90deg, #fb923c 0%, #ec4899 60%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          Archives
        </span>
      </h1>

      {/* Subtitle */}
      <p style={{
        color: "rgba(255,255,255,0.48)",
        fontSize: 15,
        lineHeight: 1.72,
        maxWidth: 480,
        margin: "0 0 36px",
        fontFamily: "inherit",
      }}>
        Your complete guide to the world of Steven Universe — characters, gem powers, fusions, and every episode.
        Save your favorites, leave reviews, and explore Beach City! 🌊
      </p>

      {/* CTA Buttons */}
      <div style={{ display: "flex", gap: 12, marginBottom: 60, flexWrap: "wrap", justifyContent: "center" }}>
        <a href="#characters" style={{
          display: "inline-block",
          padding: "12px 28px", borderRadius: 99,
          background: "linear-gradient(135deg, #e879a0, #be185d)",
          color: "#fff", fontWeight: 600, fontSize: 14,
          textDecoration: "none", cursor: "pointer",
          fontFamily: "inherit",
        }}>
          ✦ Explore Characters
        </a>
        <a href="#episodes" style={{
          display: "inline-block",
          padding: "12px 28px", borderRadius: 99,
          border: "1px solid rgba(255,255,255,0.22)",
          color: "rgba(255,255,255,0.75)", fontWeight: 600, fontSize: 14,
          textDecoration: "none", cursor: "pointer",
          fontFamily: "inherit",
        }}>
          ▶ Watch Guide
        </a>
      </div>

      {/* Orb */}
      <div style={{
        width: 200, height: 200, borderRadius: "50%",
        background: "conic-gradient(from 0deg, #f97316, #ec4899, #a855f7, #06b6d4, #22c55e, #84cc16, #f97316)",
        boxShadow: "0 0 80px rgba(168,85,247,0.45), 0 0 40px rgba(236,72,153,0.3)",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
      }}>
        <div style={{
          width: 152, height: 152, borderRadius: "50%",
          background: "rgba(255,255,255,0.18)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 52,
        }}>⭐</div>
      </div>
    </section>
  );
}