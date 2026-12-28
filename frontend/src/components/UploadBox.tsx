import { useState } from "react";
import { useDropzone } from "react-dropzone";

// ── Types ──────────────────────────────────────────────────────────────────────
type Props = {
  onFileSelect: (file: File) => void;
};

// ── File type → display label map ─────────────────────────────────────────────
const FILE_TYPE_LABEL: Record<string, string> = {
  "image/jpeg": "JPEG Image",
  "image/jpg":  "JPEG Image",
  "image/png":  "PNG Image",
  "application/pdf": "PDF Document",
};

function getFileTypeLabel(file: File): string {
  return FILE_TYPE_LABEL[file.type] ?? file.type.split("/")[1]?.toUpperCase() ?? "File";
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// ── Component ──────────────────────────────────────────────────────────────────
function UploadBox({ onFileSelect }: Props) {
  // Original state — untouched
  const [preview, setPreview] = useState<string | null>(null);

  // Original dropzone config — untouched
  const { getRootProps, getInputProps, isDragActive, acceptedFiles } =
    useDropzone({
      multiple: false,
      accept: {
        "image/*":           [".jpg", ".jpeg", ".png"],
        "application/pdf":   [".pdf"],
      },
      onDrop: (files) => {
        if (files.length > 0) {
          const selectedFile = files[0];
          onFileSelect(selectedFile);
          if (selectedFile.type.startsWith("image/")) {
            const previewUrl = URL.createObjectURL(selectedFile);
            setPreview(previewUrl);
          } else {
            setPreview(null);
          }
        }
      },
    });

  const selectedFile = acceptedFiles[0];

  return (
    <div
      {...getRootProps()}
      style={{
        position: "relative",
        cursor: "pointer",
        borderRadius: 14,
        border: `2px dashed ${isDragActive ? "var(--accent-cyan)" : "rgba(0,212,255,0.2)"}`,
        background: isDragActive
          ? "rgba(0,212,255,0.05)"
          : "rgba(13,17,23,0.6)",
        backdropFilter: "blur(10px)",
        transition: "all 0.3s ease",
        overflow: "hidden",
        boxShadow: isDragActive
          ? "0 0 40px rgba(0,212,255,0.2), inset 0 0 40px rgba(0,212,255,0.04)"
          : "none",
        transform: isDragActive ? "scale(1.01)" : "scale(1)",
      }}
      onMouseEnter={(e) => {
        if (!isDragActive) {
          (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,212,255,0.45)";
          (e.currentTarget as HTMLDivElement).style.background   = "rgba(13,17,23,0.8)";
          (e.currentTarget as HTMLDivElement).style.boxShadow    = "0 0 24px rgba(0,212,255,0.08)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isDragActive) {
          (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,212,255,0.2)";
          (e.currentTarget as HTMLDivElement).style.background   = "rgba(13,17,23,0.6)";
          (e.currentTarget as HTMLDivElement).style.boxShadow    = "none";
        }
      }}
    >
      <input {...getInputProps()} />

      {/* ── Corner accent marks ──────────────────────────────────────── */}
      {["top-left","top-right","bottom-left","bottom-right"].map((pos) => {
        const isTop    = pos.includes("top");
        const isLeft   = pos.includes("left");
        return (
          <span key={pos} style={{
            position: "absolute",
            top:    isTop    ? 10 : "auto",
            bottom: !isTop   ? 10 : "auto",
            left:   isLeft   ? 10 : "auto",
            right:  !isLeft  ? 10 : "auto",
            width: 12, height: 12,
            borderTop:    isTop    ? "2px solid rgba(0,212,255,0.5)" : "none",
            borderBottom: !isTop   ? "2px solid rgba(0,212,255,0.5)" : "none",
            borderLeft:   isLeft   ? "2px solid rgba(0,212,255,0.5)" : "none",
            borderRight:  !isLeft  ? "2px solid rgba(0,212,255,0.5)" : "none",
            pointerEvents: "none",
          }} />
        );
      })}

      {/* ── Ambient glow orbs ────────────────────────────────────────── */}
      <div style={{
        position: "absolute", top: -40, right: -40,
        width: 120, height: 120, borderRadius: "50%",
        background: isDragActive
          ? "radial-gradient(circle, rgba(0,212,255,0.15), transparent 70%)"
          : "radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)",
        pointerEvents: "none",
        transition: "background 0.4s ease",
      }} />
      <div style={{
        position: "absolute", bottom: -40, left: -40,
        width: 120, height: 120, borderRadius: "50%",
        background: isDragActive
          ? "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)"
          : "radial-gradient(circle, rgba(99,102,241,0.06), transparent 70%)",
        pointerEvents: "none",
        transition: "background 0.4s ease",
      }} />

      {/* ── Inner content ────────────────────────────────────────────── */}
      <div style={{
        position: "relative", zIndex: 1,
        padding: "32px 24px",
        display: "flex", flexDirection: "column", alignItems: "center",
        textAlign: "center",
      }}>

        {/* Upload icon hexagon */}
        <div style={{
          width: 72, height: 72, borderRadius: 16,
          background: isDragActive
            ? "rgba(0,212,255,0.15)"
            : "rgba(0,212,255,0.06)",
          border: `1px solid ${isDragActive ? "rgba(0,212,255,0.5)" : "rgba(0,212,255,0.18)"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28,
          boxShadow: isDragActive ? "0 0 20px rgba(0,212,255,0.3)" : "none",
          transition: "all 0.35s ease",
          animation: isDragActive ? "glowPulse 1.5s ease-in-out infinite" : "none",
          marginBottom: 18,
        }}>
          {isDragActive ? "📥" : "📄"}
        </div>

        {/* Heading */}
        <h3 style={{
          fontSize: 16, fontWeight: 700,
          color: isDragActive ? "var(--accent-cyan)" : "var(--text-primary)",
          letterSpacing: "-0.01em",
          transition: "color 0.3s ease",
          marginBottom: 8,
        }}>
          {isDragActive ? "Release to scan document" : "Drop identity document here"}
        </h3>

        {/* Sub-text */}
        <p style={{
          fontSize: 13, color: "var(--text-muted)", marginBottom: 20, lineHeight: 1.5,
        }}>
          {isDragActive
            ? "AI forensic analysis will begin automatically"
            : "or click to open file browser"}
        </p>

        {/* Browse button */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 7,
          padding: "9px 20px",
          background: "linear-gradient(135deg, rgba(14,165,233,0.15), rgba(99,102,241,0.15))",
          border: "1px solid rgba(0,212,255,0.25)",
          borderRadius: 9,
          fontSize: 13, fontWeight: 600,
          color: "var(--accent-cyan)",
          transition: "all 0.25s ease",
          letterSpacing: "0.02em",
        }}>
          <span style={{ fontSize: 13 }}>⬡</span>
          Browse Files
        </div>

        {/* Format tags */}
        <div style={{
          display: "flex", gap: 6, marginTop: 20, flexWrap: "wrap", justifyContent: "center",
        }}>
          {["JPG", "JPEG", "PNG", "PDF"].map((fmt) => (
            <span key={fmt} style={{
              padding: "3px 9px",
              background: "rgba(0,212,255,0.05)",
              border: "1px solid rgba(0,212,255,0.12)",
              borderRadius: 5,
              fontSize: 10, fontWeight: 700,
              color: "var(--text-muted)",
              letterSpacing: "0.1em",
              fontFamily: "var(--font-mono)",
            }}>
              {fmt}
            </span>
          ))}
        </div>
      </div>

      {/* ── Selected file preview ─────────────────────────────────────── */}
      {selectedFile && (
        <div style={{
          margin: "0 16px 16px",
          borderRadius: 12,
          overflow: "hidden",
          border: "1px solid rgba(16,185,129,0.2)",
          background: "rgba(16,185,129,0.04)",
          animation: "fadeIn 0.4s ease-out both",
        }}>
          {/* Image preview */}
          {preview && (
            <div style={{
              background: "rgba(0,0,0,0.4)",
              padding: 12,
              borderBottom: "1px solid rgba(16,185,129,0.15)",
              display: "flex", justifyContent: "center",
            }}>
              <img
                src={preview}
                alt="Document preview"
                style={{
                  maxHeight: 140, maxWidth: "100%",
                  borderRadius: 8, objectFit: "contain",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
                }}
              />
            </div>
          )}

          {/* File meta row */}
          <div style={{
            padding: "12px 14px",
            display: "flex", alignItems: "center", gap: 12,
          }}>
            {/* Doc icon */}
            <div style={{
              width: 38, height: 38, borderRadius: 8, flexShrink: 0,
              background: "rgba(16,185,129,0.1)",
              border: "1px solid rgba(16,185,129,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16,
            }}>
              {selectedFile.type === "application/pdf" ? "📋" : "🖼"}
            </div>

            {/* File info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{
                fontSize: 12, fontWeight: 600, color: "#10b981",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                fontFamily: "var(--font-mono)",
              }}>
                {selectedFile.name}
              </p>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
                {getFileTypeLabel(selectedFile)} · {formatFileSize(selectedFile.size)}
              </p>
            </div>

            {/* Check icon */}
            <span style={{
              width: 24, height: 24, borderRadius: "50%",
              background: "rgba(16,185,129,0.15)",
              border: "1px solid rgba(16,185,129,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, color: "#10b981", flexShrink: 0,
            }}>
              ✓
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default UploadBox;
