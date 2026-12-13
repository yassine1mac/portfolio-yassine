import React from "react";

export default function LanguageToggle({ language, setLanguage }) {
  const toggle = () => setLanguage((prev) => (prev === "en" ? "fr" : "en"));
  const label = language === "en" ? "FR" : "EN";

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 left-6 z-40 h-11 px-4 font-mono text-xs tracking-widest uppercase rounded-pill border transition-colors glass-strong"
      style={{
        borderColor: "var(--hairline-strong)",
        color: "var(--fg)"
      }}
      aria-label={`Switch language to ${label}`}
    >
      <span style={{ color: "var(--electric)" }}>◉</span> {label}
    </button>
  );
}
