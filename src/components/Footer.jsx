import React from "react";
import translations from "../translations";

export default function Footer({ language = "en" }) {
  const year = new Date().getFullYear();
  const t = translations[language].footer;
  const suffix = language === "fr"
    ? "conçu avec React · déployé sur GitHub Pages"
    : "built with React · deployed on GitHub Pages";

  return (
    <footer
      className="relative w-full px-6 py-10 border-t"
      style={{
        borderColor: "var(--hairline)",
        backgroundColor: "var(--bg)"
      }}
    >
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/2"
        style={{
          background: "linear-gradient(90deg, transparent, var(--electric), transparent)"
        }}
      />
      <div className="max-w-7xl mx-auto flex flex-col gap-4 sm:flex-row items-center sm:items-start justify-between">
        <div className="text-center sm:text-left">
          <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
            © {year} Yassine Chmirrou — {suffix}
          </p>
          <p className="mt-2 font-display text-sm italic" style={{ color: "var(--fg)" }}>
            {t.quote}
          </p>
        </div>
        <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-widest">
          <a
            href="https://github.com/YassineChmirrou"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition-opacity"
            style={{ color: "var(--fg-muted)" }}
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/yassinechmirrou"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition-opacity"
            style={{ color: "var(--fg-muted)" }}
          >
            LinkedIn
          </a>
          <a
            href={`${import.meta.env.BASE_URL}cv.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition-opacity"
            style={{ color: "var(--fg-muted)" }}
          >
            CV
          </a>
        </div>
      </div>
    </footer>
  );
}
