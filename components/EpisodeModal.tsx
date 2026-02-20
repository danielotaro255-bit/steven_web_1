"use client";

import { useEffect } from "react";
import { Episode } from "@/types/character";

interface EpisodeModalProps {
  episode: Episode | null;
  onClose: () => void;
}

const TAG_ICONS: Record<string, string> = {
  "Arc Starter": "🚀",
  "Lore":        "📖",
  "Key Episode": "🔑",
  "Finale":      "🏆",
  "Character":   "💫",
};

export default function EpisodeModal({ episode, onClose }: EpisodeModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = episode ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [episode]);

  if (!episode) return null;

  const icon = TAG_ICONS[episode.tag] ?? "📺";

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
            gap: 16,
            background: `radial-gradient(circle at center, ${episode.tag_color}20 0%, #060310 70%)`,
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

            {/* Episode icon */}
            <div style={{
              width: 110, height: 110, borderRadius: 24,
              background: episode.tag_color + "20",
              border: `2px solid ${episode.tag_color}44`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 58,
              boxShadow: `0 0 50px ${episode.tag_color}28`,
            }}>
              {icon}
            </div>

            {/* Season / Episode badge */}
            <div style={{
              padding: "8px 20px", borderRadius: 99,
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.15)",
              textAlign: "center",
            }}>
              <span style={{
                fontSize: 16, fontWeight: 900,
                color: "#a78bfa",
                fontFamily: "monospace",
                letterSpacing: "0.05em",
              }}>
                {episode.season}E{episode.episode}
              </span>
            </div>

            {/* Tag badge */}
            <span style={{
              fontSize: 12, fontWeight: 700,
              padding: "5px 16px", borderRadius: 99,
              background: episode.tag_color + "22",
              color: episode.tag_color,
              border: `1px solid ${episode.tag_color}44`,
              fontFamily: "inherit",
            }}>
              {episode.tag}
            </span>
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
              <span>✦</span> Must-Watch Episode
            </p>

            <h2 style={{
              fontWeight: 900, fontSize: "clamp(20px, 3vw, 30px)",
              color: "#fff", margin: "0 0 10px", lineHeight: 1.2,
              fontFamily: "inherit",
            }}>
              {episode.title}
            </h2>

            {/* Season info row */}
            <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
              <span style={{
                fontSize: 13, fontWeight: 700,
                color: "#a78bfa", fontFamily: "monospace",
              }}>
                {episode.season} · Episode {episode.episode}
              </span>
              <span style={{
                fontSize: 12, fontWeight: 600,
                padding: "2px 12px", borderRadius: 99,
                background: episode.tag_color + "22",
                color: episode.tag_color,
                border: `1px solid ${episode.tag_color}44`,
                fontFamily: "inherit",
              }}>
                {episode.tag}
              </span>
            </div>

            <div style={{
              height: 1,
              background: "linear-gradient(90deg, rgba(255,255,255,0.1), transparent)",
              marginBottom: 24,
            }} />

            {/* Description */}
            <p style={{
              fontSize: 15, color: "rgba(255,255,255,0.62)",
              lineHeight: 1.82, margin: "0 0 28px",
              fontFamily: "inherit",
            }}>
              {episode.description}
            </p>

            {/* Info cards */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: "auto" }}>
              {[
                { label: "Season",  value: episode.season },
                { label: "Episode", value: `#${episode.episode}` },
                { label: "Type",    value: episode.tag },
              ].map((item) => (
                <div key={item.label} style={{
                  padding: "10px 16px", borderRadius: 12,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  flex: 1, minWidth: 80,
                }}>
                  <p style={{
                    fontSize: 10, fontWeight: 700,
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)", margin: "0 0 4px",
                    fontFamily: "inherit",
                  }}>{item.label}</p>
                  <p style={{
                    fontSize: 13, fontWeight: 700, color: "#fff",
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
