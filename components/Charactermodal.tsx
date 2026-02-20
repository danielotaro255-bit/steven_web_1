"use client";

import { useEffect } from "react";
import { Character } from "@/types/character";

interface CharacterModalProps {
  character: Character | null;
  onClose: () => void;
}

export default function CharacterModal({ character, onClose }: CharacterModalProps) {
  // Close on ESC
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    if (character) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [character]);

  if (!character) return null;

  const affiliationColor: Record<string, string> = {
    "Crystal Gems": "#e879a0",
    "Homeworld":    "#facc15",
    "Independent":  "#38bdf8",
    "Other":        "#a78bfa",
  };
  const affColor = affiliationColor[character.affiliation] ?? "#a78bfa";

  return (
    <>
      {/* ── Backdrop ── */}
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

      {/* ── Modal wrapper ── */}
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 201,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "20px",
          pointerEvents: "none",
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            pointerEvents: "all",
            display: "flex",
            width: "100%",
            maxWidth: 920,
            maxHeight: "90vh",
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 40px 100px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.1)",
            animation: "slideUp 0.25s ease",
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          }}
        >

          {/* ══ LEFT: Image panel (40%) ════════════════════ */}
          <div style={{
            flex: "0 0 40%",
            position: "relative",
            background: "#060310",
            display: "flex",
            flexDirection: "column",
            minHeight: 480,
            overflow: "hidden",
          }}>
            {/* Close button */}
            <button
              onClick={onClose}
              style={{
                position: "absolute", top: 14, left: 14, zIndex: 10,
                width: 32, height: 32, borderRadius: "50%",
                border: "none", background: "rgba(0,0,0,0.65)",
                color: "rgba(255,255,255,0.85)", fontSize: 16,
                cursor: "pointer", display: "flex",
                alignItems: "center", justifyContent: "center",
                lineHeight: 1, transition: "background 0.15s",
                fontFamily: "inherit",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,0,0,0.95)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(0,0,0,0.65)")}
            >
              ✕
            </button>

            {character.image_url ? (
              <img
                src={character.image_url}
                alt={character.name}
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover",
                  objectPosition: "top center",
                  display: "block",
                  flex: 1,
                }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            ) : (
              /* Placeholder */
              <div style={{
                flex: 1, display: "flex",
                flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                gap: 16,
                background: `radial-gradient(circle at center, ${character.gem_color}1a 0%, #060310 70%)`,
              }}>
                <div style={{
                  width: 110, height: 110, borderRadius: 22,
                  background: character.gem_color + "22",
                  border: `2px solid ${character.gem_color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 58,
                  boxShadow: `0 0 50px ${character.gem_color}30`,
                }}>
                  {character.gem_emoji || "💎"}
                </div>
                <p style={{
                  fontSize: 12, color: "rgba(255,255,255,0.2)",
                  margin: 0, fontFamily: "inherit",
                }}>
                  No image available
                </p>
              </div>
            )}

            {/* Bottom gradient overlay */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              padding: "48px 18px 18px",
              background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)",
              pointerEvents: "none",
            }}>
              <p style={{
                margin: 0, fontWeight: 700, fontSize: 15,
                color: "#fff", fontFamily: "inherit",
              }}>
                {character.name}
              </p>
              <p style={{
                margin: "2px 0 0", fontSize: 12,
                color: character.gem_color, fontFamily: "inherit",
              }}>
                {character.gem_type}
              </p>
            </div>
          </div>

          {/* ══ RIGHT: Info panel (60%) ════════════════════ */}
          <div style={{
            flex: "0 0 60%",
            background: "linear-gradient(160deg, #1a0a2e 0%, #0f081e 100%)",
            borderLeft: "1px solid rgba(255,255,255,0.07)",
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            padding: "32px 32px 32px",
          }}>
            {/* Top row: gem icon + affiliation */}
            <div style={{
              display: "flex", alignItems: "center",
              justifyContent: "space-between", marginBottom: 20,
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 13,
                background: character.gem_color + "28",
                border: `1px solid ${character.gem_color}44`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 26,
              }}>
                {character.gem_emoji || "💎"}
              </div>

              <span style={{
                fontSize: 11, fontWeight: 700,
                padding: "5px 14px", borderRadius: 99,
                background: affColor + "1e",
                color: affColor,
                border: `1px solid ${affColor}3a`,
                letterSpacing: "0.05em",
              }}>
                {character.affiliation}
              </span>
            </div>

            {/* Name */}
            <h2 style={{
              fontWeight: 900,
              fontSize: "clamp(20px, 2.5vw, 28px)",
              color: "#fff", margin: "0 0 4px", lineHeight: 1.2,
              fontFamily: "inherit",
            }}>
              {character.name}
            </h2>

            {/* Gem type */}
            <p style={{
              fontSize: 13, color: character.gem_color,
              fontWeight: 600, margin: "0 0 20px",
              letterSpacing: "0.03em", fontFamily: "inherit",
            }}>
              {character.gem_type}
            </p>

            {/* Divider */}
            <div style={{
              height: 1,
              background: "linear-gradient(90deg, rgba(255,255,255,0.1), transparent)",
              marginBottom: 20,
            }} />

            {/* Description */}
            <p style={{
              fontSize: 14, color: "rgba(255,255,255,0.58)",
              lineHeight: 1.78, margin: "0 0 24px",
              fontFamily: "inherit",
            }}>
              {character.description || "No description available."}
            </p>

            {/* Weapon */}
            <div style={{ marginBottom: 22 }}>
              <p style={{
                fontSize: 10, fontWeight: 700,
                letterSpacing: "0.12em", textTransform: "uppercase",
                color: "rgba(255,255,255,0.28)", margin: "0 0 8px",
                fontFamily: "inherit",
              }}>
                Weapon
              </p>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "8px 16px", borderRadius: 10,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}>
                <span style={{ fontSize: 15 }}>⚔️</span>
                <span style={{
                  fontSize: 14, color: "#fff",
                  fontWeight: 600, fontFamily: "inherit",
                }}>
                  {character.weapon}
                </span>
              </div>
            </div>

            {/* Abilities */}
            {character.abilities && character.abilities.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <p style={{
                  fontSize: 10, fontWeight: 700,
                  letterSpacing: "0.12em", textTransform: "uppercase",
                  color: "rgba(255,255,255,0.28)", margin: "0 0 10px",
                  fontFamily: "inherit",
                }}>
                  Abilities
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {character.abilities.map((ability, i) => (
                    <span key={i} style={{
                      fontSize: 12, fontWeight: 600,
                      padding: "6px 14px", borderRadius: 99,
                      background: character.gem_color + "18",
                      color: character.gem_color,
                      border: `1px solid ${character.gem_color}33`,
                      fontFamily: "inherit",
                    }}>
                      {ability}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Divider */}
            <div style={{
              height: 1,
              background: "linear-gradient(90deg, rgba(255,255,255,0.08), transparent)",
              margin: "4px 0 20px",
            }} />

            {/* Gem color */}
            <div>
              <p style={{
                fontSize: 10, fontWeight: 700,
                letterSpacing: "0.12em", textTransform: "uppercase",
                color: "rgba(255,255,255,0.28)", margin: "0 0 8px",
                fontFamily: "inherit",
              }}>
                Gem Color
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: "50%",
                  background: character.gem_color,
                  boxShadow: `0 0 10px ${character.gem_color}88`,
                  flexShrink: 0,
                }} />
                <span style={{
                  fontSize: 12, color: "rgba(255,255,255,0.38)",
                  fontFamily: "monospace",
                }}>
                  {character.gem_color}
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(28px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0)    scale(1);    }
        }
      `}</style>
    </>
  );
}