export interface Character {
  id: number;
  name: string;
  gem_type: string;
  gem_icon: string;       // emoji or icon
  abilities: string[];
  affiliation: "Crystal Gems" | "Homeworld" | "Independent" | "Other";
  gem_color: string;
  favorited?: boolean;
  created_at?: string;
}

export interface Power {
  id: number;
  name: string;
  icon: string;
  owner: string;
  description: string;
  accent_color: string;
}

export interface Fusion {
  id: number;
  name: string;
  icon: string;
  components: string;     // e.g. "Ruby + Sapphire"
  gem_color: string;
}

export interface Episode {
  id: number;
  season: number;
  episode: number;
  title: string;
  description: string;
  tag: string;
  tag_color: string;      // tailwind color class or hex
}
