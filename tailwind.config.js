// tailwind.config.js
module.exports = {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Deep space palette (black + night blue)
        void: "#05070E",        // near-black background
        ink: "#0A0F1E",         // primary dark bg
        midnight: "#0D1528",    // card bg (dark)
        navy: "#102341",        // elevated surface
        steel: "#1A2B4A",       // hairline / border strong
        "surface-2": "#121C33", // second surface
        console: "#070B16",     // terminal
        paper: "#F5F7FB",       // light bg
        // Electric accents
        electric: {
          DEFAULT: "#2E6CFF",   // electric blue
          bright: "#5D8BFF",    // hover/bright
          glow: "#7CA6FF",      // glow
          deep: "#1549D6"       // deep blue
        },
        accent: {
          DEFAULT: "#2E6CFF",
          bright: "#5D8BFF"
        },
        cyber: "#22D3EE",       // cyan accent (for robotics / signals)
        neon: "#22E58F",        // terminal green
        slate: "#7E8BA3",
        mist: "#A9B3C6"
      },
      fontFamily: {
        display: ["'Space Grotesk'", "'Bricolage Grotesque'", "system-ui", "sans-serif"],
        sans: ["'Inter'", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      letterSpacing: {
        tightest: "-0.03em",
        wideish: "0.14em"
      },
      borderRadius: {
        card: "14px",
        chip: "8px",
        terminal: "18px",
        pill: "9999px"
      },
      boxShadow: {
        hairline: "0 0 0 1px rgba(16,30,51,0.08)",
        "hairline-dark": "0 0 0 1px rgba(255,255,255,0.08)",
        "glow-electric": "0 0 0 1px rgba(46,108,255,0.4), 0 10px 40px -10px rgba(46,108,255,0.45)",
        "glow-soft": "0 10px 50px -20px rgba(46,108,255,0.35)",
        "glow-cyber": "0 0 0 1px rgba(34,211,238,0.35), 0 10px 40px -15px rgba(34,211,238,0.4)"
      },
      backgroundImage: {
        "grid-light": "linear-gradient(rgba(16,30,51,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(16,30,51,0.06) 1px, transparent 1px)",
        "grid-dark": "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
        "radial-electric": "radial-gradient(1200px circle at 20% 10%, rgba(46,108,255,0.14), transparent 60%), radial-gradient(900px circle at 85% 30%, rgba(34,211,238,0.08), transparent 60%)",
        "gradient-hero": "linear-gradient(180deg, rgba(5,7,14,0) 0%, rgba(5,7,14,0.8) 80%, rgba(5,7,14,1) 100%)"
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "scan": "scan 3s linear infinite",
        "shimmer": "shimmer 2.4s linear infinite"
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      }
    }
  },
  plugins: []
};
