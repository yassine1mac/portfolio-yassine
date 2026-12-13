import React from "react";

export default function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background:
          "radial-gradient(800px circle at 50% 50%, rgba(46,108,255,0.12), transparent 60%), var(--void)"
      }}
      role="status"
      aria-label="Loading"
    >
      <div className="font-mono text-lg flex items-center gap-2" style={{ color: "#E6ECF7" }}>
        <span style={{ color: "var(--electric-bright)" }}>❯</span>
        <span className="gradient-text">Chmirrou</span>
        <span className="term-cursor" style={{ color: "#E6ECF7" }} aria-hidden />
      </div>
    </div>
  );
}
