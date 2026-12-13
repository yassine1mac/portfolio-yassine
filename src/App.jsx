import React, { useState, useEffect, Suspense, lazy } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/ErrorBoundary";
import LoadingScreen from "./components/LoadingScreen";
import ScrollToTop from "./components/ScrollToTop";
import ScrollProgress from "./components/ScrollProgress";
import SectionRail from "./components/SectionRail";
import LanguageToggle from "./components/LanguageToggle";

const AboutMe = lazy(() => import("./components/AboutMe"));
const Projects = lazy(() => import("./components/Projects"));
const Experience = lazy(() => import("./components/Experience"));
const Education = lazy(() => import("./components/Education"));
const Skills = lazy(() => import("./components/Skills"));
const TechStack = lazy(() => import("./components/TechStack"));
const Robotics = lazy(() => import("./components/Robotics"));
const Certifications = lazy(() => import("./components/Certifications"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const Contact = lazy(() => import("./components/Contact"));

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-20" role="status" aria-label="Loading section">
      <span className="font-mono text-sm" style={{ color: "var(--fg-muted)" }}>…</span>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="section-divider" />
    </div>
  );
}

function readInitialTheme() {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function readInitialLanguage() {
  if (typeof window === "undefined") return "en";
  try {
    const stored = localStorage.getItem("lang");
    if (stored === "fr" || stored === "en") return stored;
    return (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
  } catch (e) {
    return "en";
  }
}

export default function App() {
  const [theme, setTheme] = useState(readInitialTheme);
  const [language, setLanguage] = useState(readInitialLanguage);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) { /* ignore */ }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem("lang", language);
    } catch (e) { /* ignore */ }
    document.documentElement.setAttribute("lang", language);
  }, [language]);

  return (
    <ErrorBoundary>
      {isLoading ? (
        <LoadingScreen />
      ) : (
        <div className="min-h-screen font-sans" style={{ backgroundColor: "var(--bg)", color: "var(--fg)" }}>
          <ScrollProgress />
          <SectionRail />

          <Navbar theme={theme} setTheme={setTheme} language={language} />
          <LanguageToggle language={language} setLanguage={setLanguage} />

          <main id="main-content" role="main">
            <Hero language={language} />

            <Suspense fallback={<SectionLoader />}>
              <AboutMe language={language} />
            </Suspense>

            <SectionDivider />

            <Suspense fallback={<SectionLoader />}>
              <Projects language={language} />
            </Suspense>

            <SectionDivider />

            <Suspense fallback={<SectionLoader />}>
              <Experience language={language} />
            </Suspense>

            <SectionDivider />

            <Suspense fallback={<SectionLoader />}>
              <Education language={language} />
            </Suspense>

            <SectionDivider />

            <Suspense fallback={<SectionLoader />}>
              <Skills language={language} />
            </Suspense>

            <SectionDivider />

            <Suspense fallback={<SectionLoader />}>
              <TechStack language={language} />
            </Suspense>

            <SectionDivider />

            <Suspense fallback={<SectionLoader />}>
              <Robotics language={language} />
            </Suspense>

            <SectionDivider />

            <Suspense fallback={<SectionLoader />}>
              <Certifications language={language} />
            </Suspense>

            <SectionDivider />

            <Suspense fallback={<SectionLoader />}>
              <Testimonials language={language} />
            </Suspense>

            <Suspense fallback={<SectionLoader />}>
              <Contact language={language} />
            </Suspense>
          </main>

          <Footer language={language} />
          <ScrollToTop />
        </div>
      )}
    </ErrorBoundary>
  );
}
