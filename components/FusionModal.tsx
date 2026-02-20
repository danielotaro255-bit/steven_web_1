"use client";

import { useEffect } from "react";
import { Fusion } from "@/types/character";

interface FusionModalProps {
  fusion: Fusion | null;
  onClose: () => void;
}

// Fusion colour map
const FUSION_META: Record<string, { color: string; members: string[] }> = {
  "Garnet":         { color: "#7c3aed", members: ["Ruby", "Sapphire"] },
  "Opal":           { color: "#e0f2fe", members: ["Amethyst", "Pearl"] },
  "Sugilite":       { color: "#9333ea", members: ["Amethyst", "Garnet"] },
  "Sardonyx":       { color: "#fda4af", members: ["Pearl", "Garnet"] },
  "Alexandrite":    { color: "#06b6d4", members: ["Amethyst", "Pearl", "Garnet"] },
  "Stevonnie":      { color: "#a78bfa", members: ["Steven", "Connie"] },
  "Smoky Quartz":   { color: "#fb923c", members: ["Steven", "Amethyst"] },
  "Rainbow Quartz": { color: "#f472b6", members: ["Steven", "Pearl"] },
  "Sunstone":       { color: "#facc15", members: ["Steven", "Garnet"] },
  "Obsidian":       { color: "#ef4444", members: ["Steven", "All Crystal Gems"] },
};

export default function FusionModal({ fusion, onClose }: FusionModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = fusion ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [fusion]);

  if (!fusion) return null;

  const meta = FUSION_META[fusion.name] ?? { color: "#a78bfa", members: fusion.combination.split(" + ") };

  return (
    <>
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(0,0,0,0.88)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        animation: "fadeIn 0.2s ease",
      }} />

      <div style={{
        position: "fixed", inset: 0, zIndex: 201,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20, pointerEvents: "none",
      }}>
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            pointerEvents: "all",
            display: "flex",
            width: "100%",
            maxWidth: 820,
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 40px 100px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.1)",
            animation: "slideUp 0.25s ease",
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          }}
        >
          {/* LEFT: Visual (40%) */}
          <div style={{
            flex: "0 0 40%",
            position: "relative",
            minHeight: 400,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            background: `radial-gradient(circle at center, ${meta.color}22 0%, #060310 70%)`,
            borderRight: "1px solid rgba(255,255,255,0.07)",
          }}>
            <button onClick={onClose} style={{
              position: "absolute", top: 14, left: 14,
              width: 32, height: 32, borderRadius: "50%",
              border: "none", background: "rgba(0,0,0,0.6)",
              color: "rgba(255,255,255,0.8)", fontSize: 16,
              cursor: "pointer", display: "flex",
              alignItems: "center", justifyContent: "center",
              fontFamily: "inherit",
            }}>✕</button>

            {/* Big emoji */}
            <div style={{
              width: 120, height: 120, borderRadius: "50%",
              background: meta.color + "22",
              border: `2px solid ${meta.color}55`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 60,
              boxShadow: `0 0 60px ${meta.color}35`,
            }}>
              {fusion.emoji}
            </div>

            {/* Fusion label */}
            <span style={{
              fontSize: 11, fontWeight: 700,
              padding: "5px 14px", borderRadius: 99,
              background: meta.color + "22",
              color: meta.color,
              border: `1px solid ${meta.color}44`,
              letterSpacing: "0.08em",
              fontFamily: "inherit",
            }}>
              FUSION
            </span>

            {/* Member chips at bottom */}
            <div style={{
              position: "absolute", bottom: 20,
              display: "flex", gap: 6, flexWrap: "wrap",
              justifyContent: "center", padding: "0 16px",
            }}>
              {meta.members.map((m, i) => (
                <span key={i} style={{
                  fontSize: 11, fontWeight: 600,
                  padding: "3px 10px", borderRadius: 99,
                  background: "rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.55)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  fontFamily: "inherit",
                }}>
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT: Info (60%) */}
          <div style={{
            flex: "0 0 60%",
            background: "linear-gradient(160deg, #1a0a2e 0%, #0f081e 100%)",
            padding: "36px 32px",
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
          }}>
            <p style={{
              fontSize: 11, fontWeight: 700,
              letterSpacing: "0.12em", textTransform: "uppercase",
              color: "#e879a0", margin: "0 0 12px",
              display: "flex", alignItems: "center", gap: 6,
              fontFamily: "inherit",
            }}>
              <span>✦</span> Fusion
            </p>

            <h2 style={{
              fontWeight: 900, fontSize: "clamp(26px, 3.5vw, 38px)",
              color: "#fff", margin: "0 0 8px", lineHeight: 1.15,
              fontFamily: "inherit",
            }}>
              {fusion.name}
            </h2>

            <p style={{
              fontSize: 14, color: meta.color,
              fontWeight: 600, margin: "0 0 24px",
              fontFamily: "inherit",
            }}>
              {fusion.combination}
            </p>

            <div style={{
              height: 1,
              background: "linear-gradient(90deg, rgba(255,255,255,0.1), transparent)",
              marginBottom: 24,
            }} />

            {/* Members breakdown */}
            <p style={{
              fontSize: 10, fontWeight: 700,
              letterSpacing: "0.12em", textTransform: "uppercase",
              color: "rgba(255,255,255,0.28)", margin: "0 0 12px",
              fontFamily: "inherit",
            }}>
              Made up of
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 28 }}>
              {meta.members.map((member, i) => (
                <div key={i} style={{
                  padding: "10px 20px", borderRadius: 12,
                  background: meta.color + "18",
                  border: `1px solid ${meta.color}33`,
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <span style={{
                    fontSize: 16, lineHeight: 1,
                  }}>💎</span>
                  <span style={{
                    fontSize: 14, fontWeight: 700,
                    color: "#fff", fontFamily: "inherit",
                  }}>
                    {member}
                  </span>
                </div>
              ))}
            </div>

            {/* Fusion colour */}
            <div style={{ marginTop: "auto" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: "50%",
                  background: meta.color,
                  boxShadow: `0 0 10px ${meta.color}88`,
                  flexShrink: 0,
                }} />
                <span style={{
                  fontSize: 12, color: "rgba(255,255,255,0.35)",
                  fontFamily: "monospace",
                }}>
                  {meta.color}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(28px) scale(0.96)} to{opacity:1;transform:translateY(0) scale(1)} }
      `}</style>
    </>
  );
}
