import React from "react";
import SectionHeader from "./SectionHeader";
import translations from "../translations";
import useReveal from "../hooks/useReveal";

function EducationCard({ item, t }) {
  const ref = useReveal();
  return (
    <article
      ref={ref}
      className="reveal relative card-neuro p-6 md:p-7 overflow-hidden"
      style={{
        borderColor: item.current ? "color-mix(in oklab, var(--electric) 55%, var(--hairline-strong))" : undefined
      }}
    >
      {item.current && (
        <div
          aria-hidden
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent, var(--electric), var(--cyber), var(--electric), transparent)"
          }}
        />
      )}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="font-display text-xl md:text-2xl" style={{ color: "var(--fg)" }}>
            {item.degree}
          </h3>
          <div className="mt-1 text-sm" style={{ color: "var(--electric-bright)" }}>
            {item.field}
          </div>
        </div>
        {item.current && (
          <span className="chip-electric">{t.current}</span>
        )}
      </div>
      <div className="mt-2 font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
        {item.school} · {item.location} · {item.date}
      </div>
      <p className="mt-4 text-sm md:text-base leading-relaxed" style={{ color: "var(--fg-muted)" }}>
        {item.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {item.skills.map((s, i) => (
          <span
            key={i}
            className="font-mono text-[11px] px-2.5 py-1 rounded-pill border"
            style={{
              borderColor: item.current
                ? "color-mix(in oklab, var(--cyber) 40%, transparent)"
                : "var(--hairline-strong)",
              color: item.current ? "var(--cyber)" : "var(--fg-muted)"
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Education({ language = "en" }) {
  const t = translations[language].education;
  return (
    <section
      id="education"
      className="relative w-full py-24 md:py-32 px-6"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />
        <div className="grid gap-5 md:grid-cols-2">
          {t.items.map((item, i) => (
            <EducationCard key={i} item={item} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
