"use client";

export default function Navbar() {
  return (
    <nav style={{
      position: "fixed",
      top: 0, left: 0, right: 0,
      zIndex: 100,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 40px",
      height: 60,
      background: "rgba(15,8,30,0.92)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(255,255,255,0.08)",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: "#e879a0", fontSize: 16 }}>✦</span>
        <span style={{ color: "#fff", fontWeight: 700, fontSize: 14, letterSpacing: "0.03em" }}>
          Crystal Gem Archives
        </span>
      </div>

      {/* Nav links */}
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {["Characters", "Powers", "Fusions", "Episodes"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: 14,
              textDecoration: "none",
              transition: "color 0.2s",
              fontFamily: "inherit",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
          >
            {item}
          </a>
        ))}
      </div>

      {/* Sign In */}
      <button style={{
        padding: "8px 20px",
        borderRadius: 99,
        border: "none",
        background: "linear-gradient(135deg, #e879a0, #be185d)",
        color: "#fff",
        fontWeight: 600,
        fontSize: 13,
        cursor: "pointer",
        fontFamily: "inherit",
      }}>
        Sign In
      </button>
    </nav>
  );
}