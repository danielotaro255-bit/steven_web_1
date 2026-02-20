"use client";

import { useState } from "react";
import { Character } from "@/types/character";

interface CharacterCardProps {
  character: Character;
  onClick: (character: Character) => void;
}

export default function CharacterCard({ character, onClick }: CharacterCardProps) {
  const [liked, setLiked] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onClick={() => onClick(character)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: 16,
        padding: 20,
        cursor: "pointer",
        userSelect: "none",
        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        transform: hovered ? "scale(1.03)" : "scale(1)",
        background: "linear-gradient(145deg, #1e0d3e, #1a0b35)",
        border: `1px solid ${hovered ? character.gem_color + "55" : "rgba(255,255,255,0.09)"}`,
        boxShadow: hovered
          ? `0 8px 32px rgba(0,0,0,0.55), 0 0 24px ${character.gem_color}25`
          : "0 4px 20px rgba(0,0,0,0.45)",
        fontFamily: "inherit",
      }}
    >
      {/* Heart button */}
      <button
        onClick={(e) => { e.stopPropagation(); setLiked(!liked); }}
        style={{
          position: "absolute", top: 14, right: 14,
          width: 28, height: 28, borderRadius: "50%",
          border: "none", background: "rgba(255,255,255,0.1)",
          color: liked ? "#e879a0" : "rgba(255,255,255,0.38)",
          fontSize: 15, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "transform 0.15s, color 0.15s",
          fontFamily: "inherit",
        }}
      >
        {liked ? "♥" : "♡"}
      </button>

      {/* Gem icon */}
      <div style={{
        width: 60, height: 60, borderRadius: 14,
        background: character.gem_color + "25",
        border: `1px solid ${character.gem_color}44`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 30, marginBottom: 14, flexShrink: 0,
      }}>
        {character.gem_emoji || "💎"}
      </div>

      {/* Name */}
      <p style={{
        fontWeight: 700, fontSize: 15, color: "#ffffff",
        margin: "0 0 4px", paddingRight: 30, lineHeight: 1.3, fontFamily: "inherit",
      }}>
        {character.name}
      </p>

      {/* Gem type */}
      <p style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", margin: "0 0 14px", fontFamily: "inherit" }}>
        {character.gem_type}
      </p>

      {/* Ability tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {(character.abilities || []).slice(0, 3).map((ability, i) => (
          <span key={i} style={{
            fontSize: 11, padding: "4px 10px", borderRadius: 99,
            background: "rgba(255,255,255,0.09)",
            color: "rgba(255,255,255,0.55)",
            border: "1px solid rgba(255,255,255,0.1)",
            fontFamily: "inherit", whiteSpace: "nowrap",
          }}>
            {ability}
          </span>
        ))}
      </div>

      {/* "View details" hint on hover */}
      {hovered && (
        <div style={{
          position: "absolute", bottom: 14, right: 14,
          fontSize: 11, color: character.gem_color,
          fontWeight: 600, fontFamily: "inherit",
          display: "flex", alignItems: "center", gap: 4,
          opacity: 0.85,
        }}>
          View ›
        </div>
      )}
    </article>
  );
}