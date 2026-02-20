"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { Character, Fusion, Episode } from "@/types/character";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CharacterCard from "@/components/CharacterCard";
import CharacterModal from "@/components/Charactermodal";
import AbilityCard, { Ability } from "@/components/AbilityCard";
import AbilityModal from "@/components/AbilityModal";
import FusionCard from "@/components/FusionCard";
import FusionModal from "@/components/FusionModal";
import EpisodeRow from "@/components/EpisodeRow";
import EpisodeModal from "@/components/EpisodeModal";

// ── Static: Abilities ──────────────────────────────────────────
const ABILITIES: Ability[] = [
  {
    emoji: "🛡️", name: "Bubble Shield",
    character: "Steven Universe", characterColor: "#e879a0",
    description: "Generates a pink protective bubble capable of blocking almost any attack. Size scales with emotional state.",
  },
  {
    emoji: "👁️", name: "Future Vision",
    character: "Garnet / Sapphire", characterColor: "#a78bfa",
    description: "Ability to see all possible futures simultaneously. More accurate for Sapphire, filtered through emotion for Garnet.",
  },
  {
    emoji: "🌊", name: "Hydrokinesis",
    character: "Lapis Lazuli", characterColor: "#38bdf8",
    description: "Full control over all water, including the Earth's oceans. Can form constructs, wings, and a mirror prison.",
  },
  {
    emoji: "💎", name: "Holograms",
    character: "Pearl", characterColor: "#bae6fd",
    description: "Projects detailed holograms from her gem, including interactive combat simulations and historical records.",
  },
  {
    emoji: "🦎", name: "Shapeshifting",
    character: "Amethyst / Steven", characterColor: "#c084fc",
    description: "Full body transformation into any shape, creature, or person. Can hold alternate forms for extended periods.",
  },
  {
    emoji: "🧲", name: "Ferrokinesis",
    character: "Peridot", characterColor: "#4ade80",
    description: "Telekinetic control over metal objects. Developed after losing her limb enhancers — a true emergent power.",
  },
];

// ── Section header ─────────────────────────────────────────────
function SectionHeader({ tag, title, subtitle }: { tag: string; title: string; subtitle: string }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <p style={{
        display: "flex", alignItems: "center", gap: 6,
        fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
        textTransform: "uppercase", color: "#e879a0",
        margin: "0 0 10px", fontFamily: "inherit",
      }}>
        <span>✦</span> {tag}
      </p>
      <h2 style={{ fontWeight: 900, fontSize: "clamp(24px, 4vw, 38px)", color: "#fff", margin: "0 0 10px", lineHeight: 1.2, fontFamily: "inherit" }}>
        {title}
      </h2>
      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", maxWidth: 460, lineHeight: 1.65, margin: 0, fontFamily: "inherit" }}>
        {subtitle}
      </p>
    </div>
  );
}

function LoadingSpinner({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, padding: "48px 0" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{
        width: 22, height: 22, borderRadius: "50%",
        border: "2.5px solid #e879a0", borderTopColor: "transparent",
        animation: "spin 0.75s linear infinite",
      }} />
      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: "inherit" }}>{label}</span>
    </div>
  );
}

function ErrorBlock({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div style={{
      padding: "16px 20px", borderRadius: 12,
      background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.28)",
      color: "#fca5a5", fontSize: 13,
      display: "flex", alignItems: "center", gap: 12, fontFamily: "inherit",
    }}>
      <span>⚠️ Supabase error: {message}</span>
      <button onClick={onRetry} style={{
        marginLeft: "auto", padding: "4px 14px", borderRadius: 8,
        border: "1px solid rgba(239,68,68,0.35)", background: "transparent",
        color: "#fca5a5", fontSize: 12, cursor: "pointer", fontFamily: "inherit",
      }}>Retry</button>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────────
export default function Page() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [fusions,    setFusions]    = useState<Fusion[]>([]);
  const [episodes,   setEpisodes]   = useState<Episode[]>([]);

  const [loadingChars,    setLoadingChars]    = useState(true);
  const [loadingFusions,  setLoadingFusions]  = useState(true);
  const [loadingEpisodes, setLoadingEpisodes] = useState(true);

  const [errorChars,    setErrorChars]    = useState<string | null>(null);
  const [errorFusions,  setErrorFusions]  = useState<string | null>(null);
  const [errorEpisodes, setErrorEpisodes] = useState<string | null>(null);

  // ── Modal states ───────────────────────────────────────────
  const [selectedChar,    setSelectedChar]    = useState<Character | null>(null);
  const [selectedAbility, setSelectedAbility] = useState<Ability | null>(null);
  const [selectedFusion,  setSelectedFusion]  = useState<Fusion | null>(null);
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);

  // ── Fetch ──────────────────────────────────────────────────
  const fetchCharacters = useCallback(async () => {
    setLoadingChars(true); setErrorChars(null);
    const { data, error } = await supabase.from("characters").select("*").order("created_at", { ascending: true });
    if (error) setErrorChars(error.message); else setCharacters(data ?? []);
    setLoadingChars(false);
  }, []);

  const fetchFusions = useCallback(async () => {
    setLoadingFusions(true); setErrorFusions(null);
    const { data, error } = await supabase.from("fusions").select("*").order("sort_order", { ascending: true });
    if (error) setErrorFusions(error.message); else setFusions(data ?? []);
    setLoadingFusions(false);
  }, []);

  const fetchEpisodes = useCallback(async () => {
    setLoadingEpisodes(true); setErrorEpisodes(null);
    const { data, error } = await supabase.from("episodes").select("*").order("sort_order", { ascending: true });
    if (error) setErrorEpisodes(error.message); else setEpisodes(data ?? []);
    setLoadingEpisodes(false);
  }, []);

  useEffect(() => {
    fetchCharacters(); fetchFusions(); fetchEpisodes();
  }, [fetchCharacters, fetchFusions, fetchEpisodes]);

  // ── Realtime ───────────────────────────────────────────────
  useEffect(() => {
    const ch = supabase.channel("rt-characters")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "characters" }, (p) => setCharacters((prev) => [...prev, p.new as Character]))
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "characters" }, (p) => {
        setCharacters((prev) => prev.map((c) => c.id === (p.new as Character).id ? p.new as Character : c));
        setSelectedChar((cur) => cur?.id === (p.new as Character).id ? p.new as Character : cur);
      })
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "characters" }, (p) => {
        setCharacters((prev) => prev.filter((c) => c.id !== (p.old as Character).id));
        setSelectedChar((cur) => cur?.id === (p.old as Character).id ? null : cur);
      })
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);

  useEffect(() => {
    const ch = supabase.channel("rt-fusions")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "fusions" }, (p) => setFusions((prev) => [...prev, p.new as Fusion].sort((a, b) => a.sort_order - b.sort_order)))
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "fusions" }, (p) => setFusions((prev) => prev.map((f) => f.id === (p.new as Fusion).id ? p.new as Fusion : f)))
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "fusions" }, (p) => setFusions((prev) => prev.filter((f) => f.id !== (p.old as Fusion).id)))
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);

  useEffect(() => {
    const ch = supabase.channel("rt-episodes")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "episodes" }, (p) => setEpisodes((prev) => [...prev, p.new as Episode].sort((a, b) => a.sort_order - b.sort_order)))
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "episodes" }, (p) => setEpisodes((prev) => prev.map((e) => e.id === (p.new as Episode).id ? p.new as Episode : e)))
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "episodes" }, (p) => setEpisodes((prev) => prev.filter((e) => e.id !== (p.old as Episode).id)))
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, []);

  // ── Render ─────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: "100vh", background: "#0f081e", color: "#ffffff",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      <Navbar />
      <HeroSection />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        {/* Characters */}
        <section id="characters" style={{ marginBottom: 96 }}>
          <SectionHeader tag="Main Cast" title="Meet the Crystal Gems" subtitle="Click any character to explore their full bio, gem type, abilities, and story arc." />
          {loadingChars && <LoadingSpinner label="Loading Characters..." />}
          {errorChars && !loadingChars && <ErrorBlock message={errorChars} onRetry={fetchCharacters} />}
          {!loadingChars && !errorChars && characters.length === 0 && (
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>ຍັງບໍ່ມີຂໍ້ມູນ</p>
          )}
          {!loadingChars && characters.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
              {characters.map((c) => <CharacterCard key={c.id} character={c} onClick={setSelectedChar} />)}
            </div>
          )}
        </section>

        {/* Abilities */}
        <section id="powers" style={{ marginBottom: 96 }}>
          <SectionHeader tag="Abilities" title="Gem Powers & Abilities" subtitle="Every gem has a unique power tied to their gem type and emotional state." />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {ABILITIES.map((a) => <AbilityCard key={a.name} ability={a} onClick={setSelectedAbility} />)}
          </div>
        </section>

        {/* Fusions */}
        <section id="fusions" style={{ marginBottom: 96 }}>
          <SectionHeader tag="Combinations" title="Fusion Chart" subtitle="When gems dance together in perfect harmony, they form a new, more powerful being." />
          {loadingFusions && <LoadingSpinner label="Loading Fusions..." />}
          {errorFusions && !loadingFusions && <ErrorBlock message={errorFusions} onRetry={fetchFusions} />}
          {!loadingFusions && !errorFusions && fusions.length === 0 && (
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>ຍັງບໍ່ມີຂໍ້ມູນ</p>
          )}
          {!loadingFusions && fusions.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
              {fusions.map((f) => <FusionCard key={f.id} fusion={f} onClick ={setSelectedFusion} />)}
            </div>
          )}
        </section>

        {/* Episodes */}
        <section id="episodes" style={{ marginBottom: 96 }}>
          <SectionHeader tag="Must-Watch" title="Essential Episodes" subtitle="Hand-picked episodes that define the show's best moments." />
          {loadingEpisodes && <LoadingSpinner label="Loading Episodes..." />}
          {errorEpisodes && !loadingEpisodes && <ErrorBlock message={errorEpisodes} onRetry={fetchEpisodes} />}
          {!loadingEpisodes && !errorEpisodes && episodes.length === 0 && (
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>ຍັງບໍ່ມີຂໍ້ມູນ</p>
          )}
          {!loadingEpisodes && episodes.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {episodes.map((e) => <EpisodeRow key={e.id} episode={e} onClick={setSelectedEpisode} />)}
            </div>
          )}
        </section>

      </div>

      {/* Footer CTA */}
      <div style={{ maxWidth: 1200, margin: "0 auto 60px", padding: "0 32px" }}>
        <div style={{ borderRadius: 20, padding: "64px 40px", textAlign: "center", background: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #9333ea 100%)" }}>
          <h2 style={{ fontWeight: 900, fontSize: "clamp(22px, 4vw, 34px)", margin: "0 0 12px", fontFamily: "inherit" }}>
            Ready to Build This in Next.js? 🚀
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, maxWidth: 420, margin: "0 auto 32px", lineHeight: 1.65, fontFamily: "inherit" }}>
            This guide connects to Supabase for user favorites, comments, and real-time data. Sign up to save your Crystal Gem journey!
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{ padding: "12px 24px", borderRadius: 99, border: "none", background: "linear-gradient(135deg, #f97316, #ec4899)", color: "#fff", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>⭐ Create Account</button>
            <button style={{ padding: "12px 24px", borderRadius: 99, border: "1px solid rgba(255,255,255,0.3)", background: "transparent", color: "rgba(255,255,255,0.8)", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>📋 View Next.js Setup Guide</button>
          </div>
        </div>
      </div>

      {/* ── All 4 Modals ── */}
      <CharacterModal character={selectedChar}       onClose={() => setSelectedChar(null)} />
      <AbilityModal   ability={selectedAbility}      onClose={() => setSelectedAbility(null)} />
      <FusionModal    fusion={selectedFusion}        onClose={() => setSelectedFusion(null)} />
      <EpisodeModal   episode={selectedEpisode}      onClose={() => setSelectedEpisode(null)} />
    </div>
  );
}