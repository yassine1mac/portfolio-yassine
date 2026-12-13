import React, { useEffect, useRef } from "react";
import translations from "../translations";
import HeroTerminal from "./HeroTerminal";

// Animated constellation + robotic "node" background rendered on canvas.
// Lightweight, respects prefers-reduced-motion.
function NetworkCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let W = 0;
    let H = 0;
    let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const count = Math.max(28, Math.min(64, Math.floor((window.innerWidth * window.innerHeight) / 32000)));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
      r: 1 + Math.random() * 1.6
    }));

    function tick(t) {
      ctx.clearRect(0, 0, W, H);
      // Draw edges
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 0.14) {
            const alpha = (1 - d / 0.14) * 0.35;
            ctx.strokeStyle = `rgba(46, 108, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x * W, a.y * H);
            ctx.lineTo(b.x * W, b.y * H);
            ctx.stroke();
          }
        }
      }
      // Draw nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;
        }
        const pulse = reduced ? 0 : Math.sin(t * 0.001 + i) * 0.4;
        const r = n.r + pulse;
        const g = ctx.createRadialGradient(n.x * W, n.y * H, 0, n.x * W, n.y * H, r * 6);
        g.addColorStop(0, "rgba(93, 139, 255, 0.9)");
        g.addColorStop(1, "rgba(46, 108, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.x * W, n.y * H, r * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(124, 166, 255, 0.95)";
        ctx.beginPath();
        ctx.arc(n.x * W, n.y * H, r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      aria-hidden
      style={{ opacity: 0.55 }}
    />
  );
}

// Decorative rotating orbit — pure CSS, minimal cost.
function OrbitRings() {
  return (
    <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-70" aria-hidden>
      <div className="absolute inset-0 rounded-full border animate-spin-slow"
           style={{ borderColor: "rgba(46,108,255,0.15)" }} />
      <div className="absolute inset-8 rounded-full border animate-spin-slow"
           style={{ borderColor: "rgba(34,211,238,0.12)", animationDirection: "reverse", animationDuration: "28s" }} />
      <div className="absolute inset-20 rounded-full border"
           style={{ borderColor: "rgba(124,166,255,0.08)" }} />
    </div>
  );
}

export default function Hero({ language }) {
  const t = translations[language].hero;
  const demo = translations[language].heroDemo;

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32 px-6"
    >
      {/* Layered background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1200px circle at 20% 10%, rgba(46,108,255,0.14), transparent 60%), radial-gradient(900px circle at 85% 30%, rgba(34,211,238,0.08), transparent 60%)"
          }}
        />
        <div className="grid-overlay" />
        <NetworkCanvas />
        <OrbitRings />
      </div>

      <div className="relative max-w-7xl mx-auto grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20 items-center">
        {/* Left column */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span
              className="relative flex items-center gap-2 chip-electric"
              aria-hidden
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-neon opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: "var(--neon)" }} />
              </span>
              {t.status}
            </span>
          </div>

          <h1 className="h-hero">
            <span className="block gradient-text-mono">{t.title}</span>
            <span className="block mt-2 gradient-text">{t.subtitle}</span>
          </h1>

          <div className="mt-8 space-y-1 font-display text-xl md:text-2xl" style={{ color: "var(--fg)" }}>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--electric)" }}>01</span>
              {t.tagline1}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--cyber)" }}>02</span>
              {t.tagline2}
            </div>
          </div>

          <p className="mt-7 text-base sm:text-lg max-w-xl" style={{ color: "var(--fg-muted)" }}>
            {t.description}
          </p>

          <p className="mt-5 font-mono text-xs uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>
            {t.badge}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn-electric">
              {t.projectsCta}
              <span aria-hidden className="font-mono">→</span>
            </a>
            <a href="#robotics" className="btn-ghost">
              {t.roboticsCta}
              <span aria-hidden className="font-mono" style={{ color: "var(--cyber)" }}>◉</span>
            </a>
            <a
              href={`${import.meta.env.BASE_URL}cv.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              {t.cv}
              <span aria-hidden className="font-mono opacity-60">↓</span>
            </a>
          </div>

          {/* Micro-stats */}
          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            <div>
              <div className="font-display text-2xl md:text-3xl" style={{ color: "var(--fg)" }}>7+</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>{t.stats.projects}</div>
            </div>
            <div>
              <div className="font-display text-2xl md:text-3xl" style={{ color: "var(--fg)" }}>2</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>{t.stats.degree}</div>
            </div>
            <div>
              <div className="font-display text-2xl md:text-3xl" style={{ color: "var(--fg)" }}>20+</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>{t.stats.stack}</div>
            </div>
          </div>
        </div>

        {/* Right column — terminal */}
        <div className="w-full relative">
          <div className="relative shimmer-border rounded-terminal">
            <HeroTerminal demo={demo} />
          </div>
        </div>
      </div>
    </section>
  );
}
