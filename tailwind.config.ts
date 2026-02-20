import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./types/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Base backgrounds ──────────────────────────────────
        bg: {
          base:  "#0f081e", // body background (matches globals.css)
          deep:  "#16082a", // slightly lighter
          card:  "#1e0d3e", // card background top
          card2: "#1a0b35", // card background bottom
          nav:   "#120724", // navbar background
        },

        // ── Brand / accent ────────────────────────────────────
        gem: {
          pink:    "#e879a0",
          rose:    "#be185d",
          purple:  "#a855f7",
          violet:  "#7c3aed",
          sky:     "#38bdf8",
          green:   "#4ade80",
          orange:  "#fb923c",
          yellow:  "#facc15",
          red:     "#f87171",
        },
      },

      backgroundImage: {
        // Page gradient (used in Layout)
        "page-gradient":
          "linear-gradient(160deg, #1a0a2e 0%, #16082a 50%, #0d0f2b 100%)",

        // Card gradient
        "card-gradient":
          "linear-gradient(145deg, #1e0d3e, #1a0b35)",

        // Footer CTA
        "cta-gradient":
          "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #9333ea 100%)",

        // Primary button
        "btn-primary":
          "linear-gradient(135deg, #e879a0 0%, #be185d 100%)",

        // Orange-pink button
        "btn-warm":
          "linear-gradient(135deg, #f97316 0%, #ec4899 100%)",
      },

      fontFamily: {
        serif: ["Georgia", "serif"],
      },

      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.25rem",
      },

      boxShadow: {
        card:  "0 4px 24px rgba(0,0,0,0.4)",
        "card-hover": "0 8px 32px rgba(0,0,0,0.5)",
        orb:   "0 0 80px rgba(168,85,247,0.4), 0 0 40px rgba(236,72,153,0.3)",
      },

      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.5" },
        },
      },

      animation: {
        "fade-up":    "fade-up 0.5s ease both",
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;