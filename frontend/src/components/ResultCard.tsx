// ── Types ──────────────────────────────────────────────────────────────────────
type Props = {
  status: string;
  confidence: number;
  reason: string;
};

// ── Status theme resolver ──────────────────────────────────────────────────────
function getStatusTheme(status: string) {
  const s = status.toLowerCase();
  if (s.includes("genuine")) {
    return {
      color:       "#10b981",
      colorDim:    "rgba(16,185,129,0.7)",
      bg:          "rgba(16,185,129,0.07)",
      border:      "rgba(16,185,129,0.22)",
      borderBright:"rgba(16,185,129,0.5)",
      glow:        "rgba(16,185,129,0.25)",
      glowSoft:    "rgba(16,185,129,0.1)",
      icon:        "✓",
      label:       "GENUINE",
      badgeClass:  "badge-green",
      barColors:   ["#10b981", "#34d399", "#6ee7b7"],
    };
  }
  if (s.includes("forged")) {
    return {
      color:       "#ef4444",
      colorDim:    "rgba(239,68,68,0.7)",
      bg:          "rgba(239,68,68,0.07)",
      border:      "rgba(239,68,68,0.22)",
      borderBright:"rgba(239,68,68,0.5)",
      glow:        "rgba(239,68,68,0.25)",
      glowSoft:    "rgba(239,68,68,0.1)",
      icon:        "✕",
      label:       "FORGED",
      badgeClass:  "badge-red",
      barColors:   ["#ef4444", "#f87171", "#fca5a5"],
    };
  }
  return {
    color:       "#f59e0b",
    colorDim:    "rgba(245,158,11,0.7)",
    bg:          "rgba(245,158,11,0.07)",
    border:      "rgba(245,158,11,0.22)",
    borderBright:"rgba(245,158,11,0.5)",
    glow:        "rgba(245,158,11,0.25)",
    glowSoft:    "rgba(245,158,11,0.1)",
    icon:        "⚠",
    label:       "UNKNOWN",
    badgeClass:  "badge-amber",
    barColors:   ["#f59e0b", "#fbbf24", "#fcd34d"],
  };
}

// ── Component ──────────────────────────────────────────────────────────────────
function ResultCard({ status, confidence, reason }: Props) {
  const theme       = getStatusTheme(status);
  const clampedConf = Math.min(Math.max(confidence, 0), 100);
  const reasonItems = reason.split("|").map((s) => s.trim()).filter(Boolean);

  return (
    <div style={{ animation: "fadeIn 0.55s ease-out both" }}>

      {/* ── OUTER WRAPPER ─────────────────────────────────────────────── */}
      <div style={{
        background: "var(--bg-card)",
        border: `1px solid ${theme.border}`,
        borderRadius: 18,
        overflow: "hidden",
        boxShadow: `0 0 40px ${theme.glowSoft}, 0 8px 40px rgba(0,0,0,0.4)`,
        position: "relative",
      }}>

        {/* Top accent bar */}
        <div style={{
          height: 3,
          background: `linear-gradient(90deg, transparent, ${theme.color}, transparent)`,
          opacity: 0.8,
        }} />

        {/* Ambient background orbs */}
        <div style={{
          position: "absolute", top: -60, right: -60,
          width: 200, height: 200, borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.glowSoft}, transparent 65%)`,
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: -80, left: -60,
          width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.07), transparent 65%)",
          pointerEvents: "none",
        }} />

        <div style={{ padding: "24px 24px 0", position: "relative" }}>

          {/* ── HEADER ─────────────────────────────────────────────────── */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            marginBottom: 20,
            paddingBottom: 16,
            borderBottom: "1px solid rgba(0,212,255,0.08)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.18)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, color: "var(--accent-cyan)",
              }}>
                ◈
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
                  Forensic Analysis
                </p>
                <p style={{ fontSize: 11, color: "var(--text-muted)" }}>
                  AI Document Verification
                </p>
              </div>
            </div>
            <span className={`badge ${theme.badgeClass}`}>
              {theme.label}
            </span>
          </div>

          {/* ── VERDICT BLOCK ──────────────────────────────────────────── */}
          <div style={{
            borderRadius: 14,
            background: theme.bg,
            border: `1px solid ${theme.border}`,
            padding: "20px 20px 18px",
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 20,
            boxShadow: `0 0 20px ${theme.glowSoft}`,
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Verdict glow sweep */}
            <div style={{
              position: "absolute", inset: 0,
              background: `linear-gradient(135deg, ${theme.glowSoft} 0%, transparent 60%)`,
              pointerEvents: "none",
            }} />

            {/* Status icon circle */}
            <div style={{
              width: 60, height: 60, borderRadius: "50%", flexShrink: 0,
              background: theme.bg,
              border: `2px solid ${theme.borderBright}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, fontWeight: 700, color: theme.color,
              boxShadow: `0 0 20px ${theme.glow}`,
              animation: "glowPulse 2.5s ease-in-out infinite",
              position: "relative",
            }}>
              {theme.icon}
            </div>

            {/* Text */}
            <div style={{ position: "relative" }}>
              <p style={{
                fontSize: 10, fontWeight: 700, letterSpacing: "0.18em",
                textTransform: "uppercase", color: "var(--text-muted)",
                marginBottom: 4,
              }}>
                Document Verdict
              </p>
              <h2 style={{
                fontSize: 24, fontWeight: 800, letterSpacing: "-0.01em",
                color: theme.color,
                textShadow: `0 0 20px ${theme.glow}`,
                lineHeight: 1,
              }}>
                {status}
              </h2>
            </div>
          </div>

          {/* ── CONFIDENCE METER ───────────────────────────────────────── */}
          <div style={{
            background: "rgba(13,17,23,0.7)",
            border: "1px solid rgba(0,212,255,0.1)",
            borderRadius: 14,
            padding: "18px 20px",
            marginBottom: 20,
          }}>
            {/* Label row */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              marginBottom: 12,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 13, color: "var(--accent-cyan)" }}>⬡</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)" }}>
                  Confidence Score
                </span>
              </div>
              <span style={{
                fontSize: 22, fontWeight: 800,
                fontFamily: "var(--font-mono)",
                color: theme.color,
                textShadow: `0 0 16px ${theme.glow}`,
              }}>
                {clampedConf.toFixed(2)}%
              </span>
            </div>

            {/* Track */}
            <div style={{
              height: 8, borderRadius: 4,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.04)",
              overflow: "hidden",
              position: "relative",
            }}>
              {/* Fill */}
              <div style={{
                height: "100%", borderRadius: 4,
                width: `${clampedConf}%`,
                background: `linear-gradient(90deg, ${theme.barColors[0]}, ${theme.barColors[1]}, ${theme.barColors[2]})`,
                boxShadow: `0 0 10px ${theme.glow}`,
                transition: "width 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                position: "relative",
              }}>
                {/* Shimmer sweep */}
                <div style={{
                  position: "absolute", inset: 0, borderRadius: 4,
                  background: "linear-gradient(90deg, transparent 40%, rgba(255,255,255,0.3) 60%, transparent 80%)",
                  animation: "borderTrace 2.5s linear infinite",
                  backgroundSize: "200% 100%",
                }} />
              </div>
            </div>

            {/* Scale markers */}
            <div style={{
              display: "flex", justifyContent: "space-between",
              marginTop: 6,
            }}>
              {["0%", "25%", "50%", "75%", "100%"].map((m) => (
                <span key={m} style={{
                  fontSize: 9, color: "var(--text-muted)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.05em",
                }}>
                  {m}
                </span>
              ))}
            </div>
          </div>

        </div>{/* end padded wrapper */}

        {/* ── FORENSIC ANALYSIS ITEMS ────────────────────────────────── */}
        <div style={{ padding: "0 24px 24px", position: "relative" }}>
          {/* Section label */}
          <div style={{
            display: "flex", alignItems: "center", gap: 8, marginBottom: 12,
          }}>
            <span style={{ fontSize: 13, color: "var(--accent-cyan)" }}>◈</span>
            <span style={{
              fontSize: 10, fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "var(--text-muted)",
            }}>
              Forensic Analysis Detail
            </span>
            <div style={{
              flex: 1, height: 1,
              background: "linear-gradient(90deg, rgba(0,212,255,0.2), transparent)",
              marginLeft: 4,
            }} />
          </div>

          {/* Items list */}
          <div style={{
            background: "rgba(13,17,23,0.5)",
            border: "1px solid rgba(0,212,255,0.08)",
            borderRadius: 12,
            overflow: "hidden",
          }}>
            {reasonItems.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex", alignItems: "flex-start", gap: 12,
                  padding: "12px 16px",
                  borderBottom: index < reasonItems.length - 1
                    ? "1px solid rgba(0,212,255,0.05)"
                    : "none",
                  animation: "staggerIn 0.4s ease-out both",
                  animationDelay: `${index * 80}ms`,
                }}
              >
                {/* Bullet */}
                <span style={{
                  marginTop: 2, flexShrink: 0,
                  width: 18, height: 18, borderRadius: "50%",
                  background: `rgba(0,212,255,0.08)`,
                  border: "1px solid rgba(0,212,255,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 8, color: "var(--accent-cyan)",
                  fontWeight: 900,
                }}>
                  ◆
                </span>
                {/* Text */}
                <p style={{
                  fontSize: 13, color: "var(--text-secondary)",
                  lineHeight: 1.55, flex: 1,
                }}>
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* ── DISCLAIMER ──────────────────────────────────────────────── */}
          <div style={{
            marginTop: 16,
            padding: "12px 14px",
            background: "rgba(245,158,11,0.04)",
            border: "1px solid rgba(245,158,11,0.1)",
            borderRadius: 10,
            display: "flex", alignItems: "flex-start", gap: 10,
          }}>
            <span style={{ fontSize: 13, color: "#f59e0b", flexShrink: 0, marginTop: 1 }}>⚠</span>
            <p style={{
              fontSize: 11, color: "var(--text-muted)", lineHeight: 1.6,
            }}>
              AI screening result only. This assessment should not be considered
              definitive proof of document authenticity. Always verify with
              authorised personnel.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ResultCard;
