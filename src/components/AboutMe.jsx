import React from "react";
import SectionHeader from "./SectionHeader";
import translations from "../translations";
import useReveal from "../hooks/useReveal";

function Highlight({ item }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal card-neuro p-5">
      <div className="flex items-center gap-2 mb-2">
        <span aria-hidden className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--electric)" }} />
        <div className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--electric-bright)" }}>
          {item.title}
        </div>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
        {item.description}
      </p>
    </div>
  );
}

export default function AboutMe({ language = "en" }) {
  const t = translations[language].about;

  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-32 px-6"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] items-start mb-14">
          {/* Portrait with aura */}
          <div className="relative max-w-sm">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-card opacity-50 blur-2xl"
              style={{
                background: "radial-gradient(circle, rgba(46,108,255,0.25), rgba(34,211,238,0.18), transparent 70%)"
              }}
            />
            <div
              className="relative rounded-card overflow-hidden"
              style={{ border: "1px solid var(--hairline-strong)" }}
            >
              <img
                src={`${import.meta.env.BASE_URL}profile-yassine.jpg`}
                alt="Yassine Chmirrou"
                loading="lazy"
                className="w-full h-auto"
                style={{ filter: "contrast(1.05) saturate(0.9)" }}
              />
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(46,108,255,0.08), transparent 40%, transparent 60%, rgba(34,211,238,0.08))"
                }}
              />
            </div>
            <div className="mt-4 font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
              <span style={{ color: "var(--electric)" }}>◉</span> Yassine Chmirrou · Nancy / Agadir
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-5 text-base md:text-lg" style={{ color: "var(--fg-muted)" }}>
            <p>
              {t.p1_prefix}
              <span className="font-semibold" style={{ color: "var(--fg)" }}>{t.p1_role}</span>
              {t.p1_middle}
              <span style={{ color: "var(--fg)" }}>{t.p1_field}</span>
              {t.p1_suffix}
              <span style={{ color: "var(--fg)" }}>{t.p1_class}</span>
              {t.p1_end}
            </p>
            <p>{t.p2}</p>
            <p>
              {t.p3_prefix}
              <span style={{ color: "var(--fg)" }}>{t.p3_role}</span>
              {t.p3_suffix}
            </p>
            <p>
              {t.p4_prefix}
              <span className="font-semibold" style={{ color: "var(--cyber)" }}>{t.p4_bold}</span>
              {t.p4_middle}
              <span className="font-semibold" style={{ color: "var(--electric-bright)" }}>{t.p4_bold2}</span>
              {t.p4_end}
            </p>

            <blockquote
              className="mt-6 pl-5 font-display text-lg md:text-xl italic"
              style={{ borderLeft: "2px solid var(--electric)", color: "var(--fg)" }}
            >
              {t.quote}
            </blockquote>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.highlights.map((h, i) => (
            <Highlight key={i} item={h} />
          ))}
        </div>
      </div>
    </section>
  );
}
