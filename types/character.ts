// ── characters table ─────────────────────────────────────────
export interface Character {
  id: number;
  name: string;
  gem_type: string;
  weapon: string;
  description: string;
  image_url: string;
  gem_color: string;
  gem_emoji: string;
  affiliation: "Crystal Gems" | "Homeworld" | "Independent" | "Other";
  abilities: string[];
  created_at: string;
}

// ── fusions table ────────────────────────────────────────────
export interface Fusion {
  id: number;
  name: string;
  combination: string;
  emoji: string;
  sort_order: number;
  created_at: string;
}

// ── episodes table ───────────────────────────────────────────
export interface Episode {
  id: number;
  season: string;
  episode: string;
  title: string;
  description: string;
  tag: string;
  tag_color: string;
  sort_order: number;
  created_at: string;
}