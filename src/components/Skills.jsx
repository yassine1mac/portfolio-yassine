import React from "react";
import SectionHeader from "./SectionHeader";
import translations from "../translations";
import useReveal from "../hooks/useReveal";

// Core AI/Data skills (mastered) + robotics (currently learning).
// Robotics items are rendered with a distinct learning badge.
const roboticsCategory = {
  en: {
    category: "Robotics & Autonomy",
    status: "learning",
    skills: [
      "ROS 2 (Humble / Jazzy)",
      "Thymio II · Pepper",
      "Motion planning & control",
      "Perception · sensor fusion",
      "Reinforcement Learning",
      "Gazebo simulation"
    ]
  },
  fr: {
    category: "Robotique & autonomie",
    status: "learning",
    skills: [
      "ROS 2 (Humble / Jazzy)",
      "Thymio II · Pepper",
      "Planification & contrôle",
      "Perception · fusion capteurs",
      "Apprentissage par renforcement",
      "Simulation Gazebo"
    ]
  }
};

function SkillGroup({ category, variant, labels }) {
  const ref = useReveal();
  const isLearning = variant === "learning";
  const accentColor = isLearning ? "var(--cyber)" : "var(--electric)";
  return (
    <div
      ref={ref}
      className="reveal card-neuro p-6 relative overflow-hidden"
      style={{
        borderColor: isLearning
          ? "color-mix(in oklab, var(--cyber) 40%, var(--hairline-strong))"
          : undefined
      }}
    >
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`
        }}
      />
      <div className="flex items-center justify-between mb-5">
        <div
          className="font-mono text-[11px] uppercase tracking-widest"
          style={{ color: accentColor }}
        >
          {category.category}
        </div>
        <span
          className={`font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-pill ${
            isLearning ? "pill-learning" : "pill-mastered"
          }`}
        >
          {isLearning ? labels.learning : labels.mastered}
        </span>
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {category.skills.map((s, i) => (
          <li key={i}>
            <span
              className="font-mono text-xs px-2.5 py-1 rounded-chip inline-block"
              style={{
                border: `1px solid ${isLearning ? "color-mix(in oklab, var(--cyber) 25%, var(--hairline-strong))" : "var(--hairline-strong)"}`,
                color: "var(--fg)",
                background: isLearning ? "color-mix(in oklab, var(--cyber) 5%, transparent)" : "transparent"
              }}
            >
              {s}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills({ language = "en" }) {
  const t = translations[language].skills;
  const labels = { mastered: t.masteredLabel, learning: t.learningLabel };
  const roboCat = roboticsCategory[language] || roboticsCategory.en;

  return (
    <section
      id="skills"
      className="relative w-full py-24 md:py-32 px-6"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {t.categories.map((cat, i) => (
            <SkillGroup key={i} category={cat} variant="mastered" labels={labels} />
          ))}
          <SkillGroup category={roboCat} variant="learning" labels={labels} />
        </div>
      </div>
    </section>
  );
}
