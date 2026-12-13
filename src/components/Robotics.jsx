import React, { useState } from "react";
import SectionHeader from "./SectionHeader";
import translations from "../translations";
import useReveal from "../hooks/useReveal";

// Media gallery: looks for files in /public/robotics/
// Add real photos (robot-01.jpg, ...) and videos (clip-01.mp4, ...) and they
// will render automatically. If files are missing, a stylish placeholder
// frame is shown instead — so the section always looks polished.
const MEDIA_SLOTS = [
  { kind: "image", src: "robotics/robot-01.jpg", caption: "Thymio — autonomous navigation" },
  { kind: "image", src: "robotics/robot-02.jpg", caption: "Pepper — human-robot interaction" },
  { kind: "video", src: "robotics/clip-01.mp4", caption: "ROS 2 — motion planning demo" },
  { kind: "image", src: "robotics/robot-03.jpg", caption: "Lab session — perception stack" }
];

function MediaCard({ item, idx }) {
  const ref = useReveal();
  const base = import.meta.env.BASE_URL;
  const [failed, setFailed] = useState(false);
  const src = `${base}${item.src}`;

  return (
    <figure
      ref={ref}
      className="reveal relative overflow-hidden rounded-card border card-neuro scanline"
      style={{ aspectRatio: "16 / 10" }}
    >
      {/* Corner brackets */}
      <span className="pointer-events-none absolute left-2 top-2 w-3 h-3 border-t border-l" style={{ borderColor: "var(--cyber)" }} aria-hidden />
      <span className="pointer-events-none absolute right-2 top-2 w-3 h-3 border-t border-r" style={{ borderColor: "var(--cyber)" }} aria-hidden />
      <span className="pointer-events-none absolute left-2 bottom-2 w-3 h-3 border-b border-l" style={{ borderColor: "var(--cyber)" }} aria-hidden />
      <span className="pointer-events-none absolute right-2 bottom-2 w-3 h-3 border-b border-r" style={{ borderColor: "var(--cyber)" }} aria-hidden />

      {!failed && item.kind === "image" && (
        <img
          src={src}
          alt={item.caption}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {!failed && item.kind === "video" && (
        <video
          src={src}
          muted
          playsInline
          loop
          autoPlay
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
          aria-label={item.caption}
        />
      )}

      {/* Placeholder (no real media yet) */}
      {failed && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(46,108,255,0.08) 0%, rgba(34,211,238,0.04) 100%)"
          }}
        >
          <div className="text-center">
            <div className="mx-auto mb-3" aria-hidden>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <rect x="10" y="16" width="28" height="22" rx="2" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--electric)" }} />
                <circle cx="18" cy="26" r="2.5" fill="currentColor" style={{ color: "var(--cyber)" }} />
                <circle cx="30" cy="26" r="2.5" fill="currentColor" style={{ color: "var(--cyber)" }} />
                <path d="M19 32 h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ color: "var(--electric)" }} />
                <path d="M24 16 v-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ color: "var(--electric)" }} />
                <circle cx="24" cy="8" r="2" fill="currentColor" style={{ color: "var(--cyber)" }} />
                <path d="M6 42 h36" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeDasharray="2 3" style={{ color: "var(--electric)" }} />
              </svg>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--electric-bright)" }}>
              SLOT · {String(idx + 1).padStart(2, "0")}
            </div>
            <div className="mt-1 font-mono text-[10px]" style={{ color: "var(--fg-muted)" }}>
              /public/{item.src}
            </div>
          </div>
        </div>
      )}

      <figcaption
        className="absolute left-0 right-0 bottom-0 px-4 py-2 font-mono text-[11px] uppercase tracking-widest"
        style={{
          color: "#E6ECF7",
          background: "linear-gradient(0deg, rgba(5,7,14,0.85) 0%, transparent 100%)"
        }}
      >
        <span style={{ color: "var(--cyber)" }}>◉</span> {item.caption}
      </figcaption>
    </figure>
  );
}

function AreaCard({ area }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal card-neuro p-5 h-full"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--electric)" }}>
          ▸
        </span>
        <h4 className="font-display text-base" style={{ color: "var(--fg)" }}>
          {area.name}
        </h4>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
        {area.description}
      </p>
    </div>
  );
}

function PlatformCard({ platform, labels }) {
  const ref = useReveal();
  const isLearning = platform.status === "learning";
  return (
    <div
      ref={ref}
      className="reveal card-neuro p-6 flex flex-col"
    >
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-display text-lg" style={{ color: "var(--fg)" }}>
          {platform.name}
        </h4>
        <span className={`font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-pill ${isLearning ? "pill-learning" : "pill-mastered"}`}>
          {isLearning ? labels.learning : labels.mastered}
        </span>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
        {platform.description}
      </p>
    </div>
  );
}

export default function Robotics({ language = "en" }) {
  const t = translations[language].robotics;

  return (
    <section
      id="robotics"
      className="relative w-full py-28 md:py-36 px-6 overflow-hidden"
      style={{ backgroundColor: "var(--bg)" }}
    >
      {/* Ambient glow */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-20 left-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(34,211,238,0.10), transparent 60%)",
            filter: "blur(40px)"
          }}
        />
        <div
          className="absolute -bottom-20 right-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(46,108,255,0.08), transparent 60%)",
            filter: "blur(50px)"
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        {/* Signature banner */}
        <div
          className="mb-14 rounded-card border p-6 md:p-8 glass"
          style={{ borderColor: "color-mix(in oklab, var(--electric) 40%, transparent)" }}
        >
          <div className="flex flex-wrap items-center gap-4 justify-between">
            <blockquote className="font-display text-xl md:text-2xl leading-tight" style={{ color: "var(--fg)" }}>
              <span style={{ color: "var(--electric-bright)" }}>“</span>
              {t.signature}
              <span style={{ color: "var(--electric-bright)" }}>”</span>
            </blockquote>
            <div className="flex flex-wrap gap-2">
              <span className="chip-electric">{t.statusMastered}</span>
              <span className="chip-cyber">{t.statusLearning}</span>
            </div>
          </div>
        </div>

        {/* Media gallery */}
        <div className="mb-16">
          <div className="flex items-baseline justify-between mb-6 gap-4 flex-wrap">
            <h3 className="font-display text-xl md:text-2xl" style={{ color: "var(--fg)" }}>
              {t.galleryTitle}
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-widest max-w-md text-right" style={{ color: "var(--fg-muted)" }}>
              {t.galleryHint}
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {MEDIA_SLOTS.map((m, i) => (
              <MediaCard key={i} item={m} idx={i} />
            ))}
          </div>
        </div>

        {/* Focus areas */}
        <div className="mb-16">
          <h3 className="font-display text-xl md:text-2xl mb-6" style={{ color: "var(--fg)" }}>
            {t.areasTitle}
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.areas.map((a, i) => (
              <AreaCard key={i} area={a} />
            ))}
          </div>
        </div>

        {/* Platforms */}
        <div>
          <h3 className="font-display text-xl md:text-2xl mb-6" style={{ color: "var(--fg)" }}>
            {t.platformsTitle}
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {t.platforms.map((p, i) => (
              <PlatformCard
                key={i}
                platform={p}
                labels={{ mastered: t.statusMastered, learning: t.statusLearning }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
