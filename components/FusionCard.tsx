"use client";

import { useState } from "react";
import { Fusion } from "@/types/character";

interface FusionCardProps {
  fusion: Fusion;
  onClick: (fusion: Fusion) => void;
}

export default function FusionCard({ fusion, onClick }: FusionCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onClick={() => onClick(fusion)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 18px",
        borderRadius: 14,
        cursor: "pointer",
        background: hovered
          ? "linear-gradient(145deg, #251245, #1e0d3e)"
          : "linear-gradient(145deg, #1e0d3e, #190b32)",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.09)"}`,
        boxShadow: "0 2px 14px rgba(0,0,0,0.32)",
        transform: hovered ? "scale(1.02)" : "scale(1)",
        transition: "transform 0.2s ease, background 0.2s ease, border-color 0.2s ease",
        fontFamily: "inherit",
      }}
    >
      {/* Emoji circle */}
      <div style={{
        width: 40, height: 40,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.09)",
        border: "1px solid rgba(255,255,255,0.13)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 20, flexShrink: 0,
      }}>
        {fusion.emoji}
      </div>

      {/* Text */}
      <div style={{ flex: 1 }}>
        <p style={{ fontWeight: 700, fontSize: 14, color: "#fff", margin: 0, fontFamily: "inherit" }}>
          {fusion.name}
        </p>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", margin: "3px 0 0", fontFamily: "inherit" }}>
          {fusion.combination}
        </p>
      </div>

      {/* Arrow */}
      <span style={{
        fontSize: 14,
        color: hovered ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.2)",
        flexShrink: 0,
        transition: "color 0.2s",
        fontFamily: "inherit",
      }}>
        ›
      </span>
    </article>
  );
}