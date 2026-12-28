// Navbar.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Dark glassy sidebar nav (used by Home.tsx).
// All original href="#" links preserved exactly — only visual styling changed.
// ─────────────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home",   icon: "⬡", href: "#" },
  { label: "Upload", icon: "◈", href: "#" },
  { label: "About",  icon: "◉", href: "#" },
];

function Navbar() {
  return (
    <nav style={{
      width: "100%",
      background: "rgba(8, 12, 16, 0.9)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(0, 212, 255, 0.1)",
      position: "sticky",
      top: 0,
      zIndex: 50,
      fontFamily: "var(--font-sans)",
    }}>
      {/* Animated top edge */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: 2,
        background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.6), rgba(99,102,241,0.6), transparent)",
        backgroundSize: "200% 100%",
        animation: "borderTrace 4s linear infinite",
      }} />

      <div style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "0 28px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}>

        {/* ── LOGO ───────────────────────────────────────────────────── */}
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          {/* Hex icon */}
          <div style={{
            width: 34, height: 34,
            background: "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(99,102,241,0.2))",
            border: "1px solid rgba(0,212,255,0.3)",
            borderRadius: 9,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 15,
            boxShadow: "0 0 14px rgba(0,212,255,0.15)",
          }}>
            ⬡
          </div>

          {/* Wordmark */}
          <div>
            <span style={{
              fontSize: 16, fontWeight: 800, letterSpacing: "-0.01em",
              background: "linear-gradient(135deg, #00d4ff, #6366f1)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              AI-ID Detect
            </span>
            <div style={{
              fontSize: 9, color: "rgba(148,163,184,0.6)",
              letterSpacing: "0.14em", textTransform: "uppercase",
              lineHeight: 1, marginTop: 2,
            }}>
              Forensic Intelligence
            </div>
          </div>
        </a>

        {/* ── NAV LINKS ──────────────────────────────────────────────── */}
        <div style={{
          display: "flex", alignItems: "center", gap: 4,
        }}>
          {NAV_LINKS.map(({ label, icon, href }) => (
            <a
              key={label}
              href={href}
              style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                padding: "8px 16px",
                borderRadius: 9,
                fontSize: 13, fontWeight: 500,
                color: "var(--text-secondary)",
                textDecoration: "none",
                border: "1px solid transparent",
                transition: "all 0.2s ease",
                letterSpacing: "0.01em",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(0,212,255,0.07)";
                el.style.color      = "var(--accent-cyan)";
                el.style.borderColor = "rgba(0,212,255,0.18)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background  = "transparent";
                el.style.color       = "var(--text-secondary)";
                el.style.borderColor = "transparent";
              }}
            >
              <span style={{ fontSize: 12, opacity: 0.7 }}>{icon}</span>
              {label}
            </a>
          ))}
        </div>

        {/* ── RIGHT SIDE META ────────────────────────────────────────── */}
        <div style={{
          display: "flex", alignItems: "center", gap: 12,
        }}>
          {/* System status pill */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "5px 12px",
            background: "rgba(0,212,255,0.05)",
            border: "1px solid rgba(0,212,255,0.12)",
            borderRadius: 20,
            fontSize: 11, color: "var(--text-secondary)",
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: "50%",
              background: "#10b981",
              boxShadow: "0 0 6px #10b981",
              display: "inline-block",
              animation: "glowPulse 2s ease-in-out infinite",
            }} />
            System Online
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
