import React from "react";
import SectionHeader from "./SectionHeader";
import translations from "../translations";
import useReveal from "../hooks/useReveal";

function ExperienceItem({ item, isFirst }) {
  const ref = useReveal();
  return (
    <article ref={ref} className="reveal relative">
      {/* Timeline node */}
      <span
        aria-hidden
        className="hidden md:block absolute -left-[31px] top-1 w-3 h-3 rounded-full"
        style={{
          background: isFirst
            ? "radial-gradient(circle, var(--neon), var(--electric))"
            : "var(--electric)",
          boxShadow: isFirst ? "0 0 20px rgba(34,229,143,0.6)" : "0 0 14px rgba(46,108,255,0.5)"
        }}
      />
      <div className="card-neuro p-6 md:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
          <div>
            <h3 className="font-display text-lg md:text-xl" style={{ color: "var(--fg)" }}>
              {item.role}
            </h3>
            <div className="mt-1 font-mono text-sm" style={{ color: "var(--electric-bright)" }}>
              {item.company} · {item.location}
            </div>
          </div>
          <div className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
            {item.date}
          </div>
        </div>
        <ul className="mt-4 space-y-2">
          {item.highlights.map((h, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              <span aria-hidden className="mt-2 flex-shrink-0 w-1 h-1 rounded-full" style={{ backgroundColor: "var(--electric)" }} />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {item.tech.map((tag, i) => (
            <span
              key={i}
              className="font-mono text-[11px] px-2 py-0.5 rounded-pill border"
              style={{ borderColor: "var(--hairline-strong)", color: "var(--fg-muted)" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Experience({ language = "en" }) {
  const t = translations[language].experience;
  return (
    <section
      id="experience"
      className="relative w-full py-24 md:py-32 px-6"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="relative md:pl-10">
          {/* Vertical rail */}
          <div
            aria-hidden
            className="hidden md:block absolute left-[7px] top-2 bottom-2 w-px"
            style={{
              background: "linear-gradient(180deg, var(--neon) 0%, var(--electric) 20%, var(--electric) 80%, transparent 100%)"
            }}
          />
          <div className="space-y-6">
            {t.items.map((item, i) => (
              <ExperienceItem key={i} item={item} isFirst={i === 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
