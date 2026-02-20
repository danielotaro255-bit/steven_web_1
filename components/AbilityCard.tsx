"use client";

import { useState } from "react";

export interface Ability {
  emoji: string;
  name: string;
  character: string;
  characterColor: string;
  description: string;
}

interface AbilityCardProps {
  ability: Ability;
  onClick: (ability: Ability) => void;
}

export default function AbilityCard({ ability, onClick }: AbilityCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onClick={() => onClick(ability)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 16,
        padding: 24,
        cursor: "pointer",
        position: "relative",
        background: "linear-gradient(145deg, #1e0d3e, #1a0b35)",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.09)"}`,
        boxShadow: hovered ? "0 8px 32px rgba(0,0,0,0.55)" : "0 4px 20px rgba(0,0,0,0.4)",
        transform: hovered ? "scale(1.02)" : "scale(1)",
        transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
        fontFamily: "inherit",
      }}
    >
      <div style={{ fontSize: 34, marginBottom: 14, lineHeight: 1 }}>
        {ability.emoji}
      </div>

      <p style={{ fontWeight: 700, fontSize: 16, color: "#fff", margin: "0 0 6px", fontFamily: "inherit" }}>
        {ability.name}
      </p>

      <p style={{ fontSize: 13, fontWeight: 600, color: ability.characterColor, margin: "0 0 12px", fontFamily: "inherit" }}>
        {ability.character}
      </p>

      <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.65, margin: 0, fontFamily: "inherit" }}>
        {ability.description}
      </p>

      {hovered && (
        <span style={{
          position: "absolute", bottom: 16, right: 16,
          fontSize: 11, fontWeight: 600,
          color: ability.characterColor,
          fontFamily: "inherit",
        }}>
          View ›
        </span>
      )}
    </article>
  );
}