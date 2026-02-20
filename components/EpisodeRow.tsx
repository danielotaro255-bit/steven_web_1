"use client";

import { Episode } from "@/types/character";

interface EpisodeRowProps {
  episode: Episode;
  onClick: (episode: Episode) => void;
}

export default function EpisodeRow({ episode, onClick }: EpisodeRowProps) {
  return (
    <div
      onClick={() => onClick(episode)}
      style={{
        display: "flex", alignItems: "center", gap: 20,
        padding: "16px 22px", borderRadius: 14, cursor: "pointer",
        background: "linear-gradient(145deg, #1e0d3e, #190b32)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
        transition: "transform 0.2s ease, border-color 0.2s ease, background 0.2s ease",
        fontFamily: "inherit",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "scale(1.01)";
        el.style.borderColor = "rgba(255,255,255,0.16)";
        el.style.background = "linear-gradient(145deg, #251245, #1e0d3e)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "scale(1)";
        el.style.borderColor = "rgba(255,255,255,0.08)";
        el.style.background = "linear-gradient(145deg, #1e0d3e, #190b32)";
      }}
    >
      <span style={{
        flexShrink: 0, fontSize: 13, fontWeight: 700,
        color: "#a78bfa", fontFamily: "monospace",
        whiteSpace: "nowrap", minWidth: 52,
      }}>
        {episode.season}E{episode.episode}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontWeight: 700, fontSize: 14, color: "#fff", margin: "0 0 4px", fontFamily: "inherit" }}>
          {episode.title}
        </p>
        <p style={{
          fontSize: 12, color: "rgba(255,255,255,0.42)",
          lineHeight: 1.55, margin: 0, fontFamily: "inherit",
        }}>
          {episode.description}
        </p>
      </div>
      <span style={{
        flexShrink: 0, fontSize: 11, fontWeight: 600,
        padding: "4px 12px", borderRadius: 99,
        background: episode.tag_color + "22",
        color: episode.tag_color,
        border: `1px solid ${episode.tag_color}44`,
        whiteSpace: "nowrap", fontFamily: "inherit",
      }}>
        {episode.tag}
      </span>
      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", flexShrink: 0, fontFamily: "inherit" }}>›</span>
    </div>
  );
}