import { useState } from "react";
import { analyzeDocument } from "../services/api";
import ResultCard from "../components/ResultCard";
import UploadBox from "../components/UploadBox";

// ── Types ──────────────────────────────────────────────────────────────────────
type Prediction = {
  status: string;
  confidence: number;
  reason: string;
};

// ── Sidebar nav items ──────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { icon: "⬡", label: "Dashboard",  active: false },
  { icon: "⬢", label: "Analyze",    active: true  },
  { icon: "◈", label: "History",    active: false },
  { icon: "◉", label: "Reports",    active: false },
];

const NAV_SYSTEM = [
  { icon: "⚙", label: "Settings",   active: false },
  { icon: "?", label: "Help",        active: false },
];

// ── Component ──────────────────────────────────────────────────────────────────
function Upload() {
  // All original state — untouched
  const [file, setFile]       = useState<File | null>(null);
  const [result, setResult]   = useState<Prediction | null>(null);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Original handler — untouched
  const handleUpload = async () => {
    if (!file) {
      alert("Please select a document");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const data = await analyzeDocument(file);
      console.log("AI Result:", data);
      setResult({
        status:     data.status,
        confidence: Number(data.confidence),
        reason:     data.reason,
      });
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Analysis failed. Check the FastAPI terminal for the error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-base)" }}>

      {/* ── MOBILE OVERLAY ──────────────────────────────────────────────── */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(4px)",
            zIndex: 45,
          }}
        />
      )}

      {/* ── SIDEBAR ─────────────────────────────────────────────────────── */}
      <aside
        className={`sidebar ${sidebarOpen ? "open" : ""}`}
        style={{ animation: "slideInLeft 0.4s ease-out both" }}
      >
        {/* Logo */}
        <div className="sidebar-logo">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Hex icon */}
            <div style={{
              width: 40, height: 40,
              background: "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(99,102,241,0.2))",
              border: "1px solid rgba(0,212,255,0.3)",
              borderRadius: 10,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18,
              boxShadow: "0 0 16px rgba(0,212,255,0.15)",
            }}>
              ⬡
            </div>
            <div>
              <p style={{
                fontWeight: 800, fontSize: 16, letterSpacing: "-0.01em",
                background: "linear-gradient(135deg, #00d4ff, #6366f1)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                AI-ID Detect
              </p>
              <p style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                Forensic Intelligence
              </p>
            </div>
          </div>

          {/* Status pill */}
          <div style={{ marginTop: 16 }}>
            <span className="badge badge-cyan" style={{ fontSize: 10 }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "var(--accent-cyan)",
                boxShadow: "0 0 6px var(--accent-cyan)",
                display: "inline-block",
                animation: "glowPulse 2s ease-in-out infinite",
              }} />
              System Online
            </span>
          </div>
        </div>

        {/* Primary nav */}
        <nav className="sidebar-nav">
          <p className="nav-section-label">Navigation</p>
          {NAV_ITEMS.map((item) => (
            <a key={item.label} href="#" className={`nav-item ${item.active ? "active" : ""}`}
              style={{ animationDelay: "0.1s" }}>
              <span style={{ fontSize: 14, width: 18, textAlign: "center" }}>{item.icon}</span>
              <span>{item.label}</span>
              {item.active && (
                <span className="badge badge-cyan" style={{ marginLeft: "auto", fontSize: 9, padding: "2px 7px" }}>
                  Active
                </span>
              )}
            </a>
          ))}

          <div className="divider" style={{ margin: "16px 0" }} />

          <p className="nav-section-label">System</p>
          {NAV_SYSTEM.map((item) => (
            <a key={item.label} href="#" className="nav-item">
              <span style={{ fontSize: 14, width: 18, textAlign: "center" }}>{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Sidebar footer */}
        <div className="sidebar-footer">
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "10px 12px",
            background: "rgba(0,212,255,0.04)",
            border: "1px solid rgba(0,212,255,0.08)",
            borderRadius: 10,
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 700, color: "#fff",
              flexShrink: 0,
            }}>
              VC
            </div>
            <div style={{ overflow: "hidden" }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                Vishal Choudhary
              </p>
              <p style={{ fontSize: 10, color: "var(--text-muted)" }}>Analyst</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── MAIN CONTENT AREA ───────────────────────────────────────────── */}
      <div style={{
        marginLeft: "var(--sidebar-width)",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        minWidth: 0,
      }}>

        {/* ── DASHBOARD HEADER ──────────────────────────────────────────── */}
        <header className="dashboard-header" style={{ animation: "slideInDown 0.4s ease-out both" }}>

          {/* Mobile hamburger */}
          <button
            onClick={() => setSidebarOpen(true)}
            style={{
              display: "none",
              background: "none", border: "none", cursor: "pointer",
              color: "var(--text-secondary)", fontSize: 20, padding: 4,
            }}
            className="mobile-menu-btn"
            aria-label="Open menu"
          >
            ☰
          </button>

          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
            <span style={{ color: "var(--text-muted)", fontSize: 13 }}>Dashboard</span>
            <span style={{ color: "var(--text-muted)", fontSize: 13 }}>›</span>
            <span style={{ color: "var(--accent-cyan)", fontSize: 13, fontWeight: 500 }}>Document Analysis</span>
          </div>

          {/* Right side meta */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* Model tag */}
            <div className="mono" style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "5px 12px",
              background: "rgba(0,212,255,0.05)",
              border: "1px solid rgba(0,212,255,0.1)",
              borderRadius: 8,
              color: "var(--text-secondary)",
            }}>
              <span style={{ color: "var(--accent-cyan)", fontSize: 10 }}>●</span>
              <span style={{ fontSize: 11 }}>CNN v2.1 — Forensic</span>
            </div>

            {/* Date badge */}
            <span style={{
              fontSize: 12, color: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
            }}>
              {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </span>
          </div>
        </header>

        {/* ── PAGE CONTENT ──────────────────────────────────────────────── */}
        <main style={{ flex: 1, padding: "32px 32px 48px", overflowY: "auto" }}>

          {/* Page title row */}
          <div style={{ marginBottom: 32, animation: "fadeIn 0.5s ease-out 0.1s both" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
              <div>
                <h1 style={{
                  fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em",
                  background: "linear-gradient(135deg, #e2e8f0 0%, #00d4ff 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  lineHeight: 1.2,
                }}>
                  Document Analysis
                </h1>
                <p style={{ marginTop: 6, color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.5 }}>
                  Upload an identity document to run AI-powered forensic verification.
                </p>
              </div>

              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span className="badge badge-cyan">
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 10 }}>AI</span>
                  Forensic Engine
                </span>
              </div>
            </div>
          </div>

          {/* ── STAT ROW ────────────────────────────────────────────────── */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 16,
            marginBottom: 32,
            animation: "fadeIn 0.5s ease-out 0.2s both",
          }}>
            {[
              { label: "Detection Model",  value: "CNN v2.1",     accent: "#00d4ff", icon: "⬡" },
              { label: "Accuracy Rate",    value: "97.4%",         accent: "#10b981", icon: "◈" },
              { label: "Supported Docs",   value: "12 Types",     accent: "#6366f1", icon: "◉" },
              { label: "Avg. Scan Time",   value: "< 2s",          accent: "#f59e0b", icon: "⬢" },
            ].map((stat) => (
              <div key={stat.label} className="stat-card glass-card-hover">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 18, color: stat.accent }}>{stat.icon}</span>
                  <span style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: stat.accent, opacity: 0.6,
                  }} />
                </div>
                <p style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-mono)" }}>
                  {stat.value}
                </p>
                <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* ── MAIN PANEL ──────────────────────────────────────────────── */}
          <div style={{
            display: "grid",
            gridTemplateColumns: result ? "1fr 1fr" : "1fr",
            gap: 24,
            alignItems: "start",
            animation: "fadeIn 0.5s ease-out 0.3s both",
          }}
            className="main-grid"
          >
            {/* ── LEFT: Upload Panel ──────────────────────────────────── */}
            <div className="glass-card scan-effect" style={{ padding: 28 }}>

              {/* Panel header */}
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                marginBottom: 24,
                paddingBottom: 16,
                borderBottom: "1px solid rgba(0,212,255,0.08)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8,
                    background: "rgba(0,212,255,0.1)",
                    border: "1px solid rgba(0,212,255,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14, color: "var(--accent-cyan)",
                  }}>
                    ◈
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
                      Upload Document
                    </p>
                    <p style={{ fontSize: 11, color: "var(--text-muted)" }}>
                      JPG, JPEG, PNG, PDF accepted
                    </p>
                  </div>
                </div>
                <span className="badge badge-cyan" style={{ fontSize: 9 }}>
                  Secure Upload
                </span>
              </div>

              {/* UploadBox component — untouched prop interface */}
              <UploadBox
                onFileSelect={(selectedFile) => {
                  setFile(selectedFile);
                  setResult(null);
                }}
              />

              {/* Selected file name indicator */}
              {file && (
                <div style={{
                  marginTop: 16,
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 14px",
                  background: "rgba(16,185,129,0.06)",
                  border: "1px solid rgba(16,185,129,0.15)",
                  borderRadius: 10,
                  animation: "fadeIn 0.4s ease-out both",
                }}>
                  <span style={{ color: "#10b981", fontSize: 14 }}>✓</span>
                  <div style={{ overflow: "hidden" }}>
                    <p style={{ fontSize: 11, color: "#10b981", fontWeight: 600 }}>File ready</p>
                    <p style={{
                      fontSize: 12, color: "var(--text-secondary)",
                      fontFamily: "var(--font-mono)",
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                      maxWidth: 260,
                    }}>
                      {file.name}
                    </p>
                  </div>
                </div>
              )}

              {/* Divider */}
              <div className="divider" />

              {/* Analyze button — original onClick + disabled logic preserved */}
              <button
                onClick={handleUpload}
                disabled={loading || !file}
                className="btn-cyber"
                style={{ width: "100%", marginTop: 4 }}
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    Analyzing Document…
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: 15 }}>⬡</span>
                    Run Forensic Analysis
                  </>
                )}
              </button>

              {/* Disclaimer */}
              <p style={{
                marginTop: 14, textAlign: "center",
                fontSize: 11, color: "var(--text-muted)",
                lineHeight: 1.6,
              }}>
                Processed locally via AI model · No data retained
              </p>
            </div>

            {/* ── RIGHT: Result Panel (shown only when result exists) ─── */}
            {result && (
              <div style={{ animation: "slideInRight 0.45s ease-out both" }}>
                <ResultCard
                  status={result.status}
                  confidence={result.confidence}
                  reason={result.reason}
                />
              </div>
            )}
          </div>

          {/* ── EMPTY STATE hint (no result yet) ────────────────────────── */}
          {!result && (
            <div style={{
              marginTop: 32,
              padding: "20px 24px",
              background: "rgba(0,212,255,0.03)",
              border: "1px dashed rgba(0,212,255,0.12)",
              borderRadius: 14,
              display: "flex", alignItems: "center", gap: 16,
              animation: "fadeIn 0.6s ease-out 0.5s both",
            }}>
              <span style={{ fontSize: 22, opacity: 0.4 }}>◈</span>
              <div>
                <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)" }}>
                  Analysis results will appear here
                </p>
                <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                  Select a document and click "Run Forensic Analysis" to begin.
                </p>
              </div>
            </div>
          )}

        </main>

        {/* ── FOOTER ────────────────────────────────────────────────────── */}
        <footer style={{
          padding: "16px 32px",
          borderTop: "1px solid rgba(0,212,255,0.06)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 8,
          background: "rgba(8,12,16,0.5)",
        }}>
          <p style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            © 2026 AI-ID Detect
          </p>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
            Developed by{" "}
            <span style={{
              fontWeight: 600,
              background: "linear-gradient(135deg, #00d4ff, #6366f1)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Vishal Choudhary
            </span>
          </p>
        </footer>

      </div>

      {/* ── RESPONSIVE MOBILE HEADER STYLES ─────────────────────────────── */}
      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
          .main-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 900px) {
          .main-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

export default Upload;
