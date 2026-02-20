"use client";

import { useEffect } from "react";
import { Ability } from "@/components/AbilityCard";

interface AbilityModalProps {
  ability: Ability | null;
  onClose: () => void;
}

export default function AbilityModal({ ability, onClose }: AbilityModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = ability ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [ability]);

  if (!ability) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 200,
          background: "rgba(0,0,0,0.88)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          animation: "fadeIn 0.2s ease",
        }}
      />

      {/* Modal */}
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
          {/* LEFT: Visual panel (40%) */}
          <div style={{
            flex: "0 0 40%",
            position: "relative",
            minHeight: 380,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: `radial-gradient(circle at center, ${ability.characterColor}22 0%, #060310 70%)`,
            borderRight: "1px solid rgba(255,255,255,0.07)",
            gap: 16,
          }}>
            {/* Close btn */}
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
              width: 120, height: 120, borderRadius: 28,
              background: ability.characterColor + "22",
              border: `2px solid ${ability.characterColor}44`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 64,
              boxShadow: `0 0 60px ${ability.characterColor}30`,
            }}>
              {ability.emoji}
            </div>

            {/* Character badge */}
            <span style={{
              fontSize: 12, fontWeight: 700,
              padding: "6px 16px", borderRadius: 99,
              background: ability.characterColor + "22",
              color: ability.characterColor,
              border: `1px solid ${ability.characterColor}44`,
              fontFamily: "inherit",
            }}>
              {ability.character}
            </span>
          </div>

          {/* RIGHT: Info panel (60%) */}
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
              <span>✦</span> Gem Ability
            </p>

            <h2 style={{
              fontWeight: 900, fontSize: "clamp(22px, 3vw, 32px)",
              color: "#fff", margin: "0 0 8px", lineHeight: 1.2,
              fontFamily: "inherit",
            }}>
              {ability.name}
            </h2>

            <p style={{
              fontSize: 13, color: ability.characterColor,
              fontWeight: 600, margin: "0 0 24px",
              fontFamily: "inherit",
            }}>
              {ability.character}
            </p>

            <div style={{
              height: 1,
              background: "linear-gradient(90deg, rgba(255,255,255,0.1), transparent)",
              marginBottom: 24,
            }} />

            <p style={{
              fontSize: 15, color: "rgba(255,255,255,0.65)",
              lineHeight: 1.82, margin: "0 0 28px",
              fontFamily: "inherit",
            }}>
              {ability.description}
            </p>

            {/* Info chips */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "auto" }}>
              {[
                { label: "Type", value: "Gem Power" },
                { label: "User", value: ability.character },
              ].map((item) => (
                <div key={item.label} style={{
                  padding: "10px 16px", borderRadius: 12,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}>
                  <p style={{
                    fontSize: 10, fontWeight: 700,
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)", margin: "0 0 4px",
                    fontFamily: "inherit",
                  }}>{item.label}</p>
                  <p style={{
                    fontSize: 13, fontWeight: 600, color: "#fff",
                    margin: 0, fontFamily: "inherit",
                  }}>{item.value}</p>
                </div>
              ))}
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
