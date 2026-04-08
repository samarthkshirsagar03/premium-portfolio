// ============================================================
// App.tsx — Main application entry point
// Composes all portfolio sections in order.
// No routing needed — single-page scroll portfolio.
// ============================================================

import { useEffect, useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

// ── Custom Cursor Effect ───────────────────────────────────
// A subtle glow cursor dot that follows the mouse position.
// EDIT: Remove <CustomCursor /> from the render if you prefer the default cursor.
function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(
        target.closest("a, button, [role='button'], input, textarea") !== null,
      );
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", handleOver);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", handleOver);
    };
  }, []);

  return (
    <>
      {/* Outer glow ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-[9998] rounded-full border border-accent/40 transition-[width,height,transform,opacity] duration-300"
        style={{
          width: isHovering ? 44 : 32,
          height: isHovering ? 44 : 32,
          transform: `translate(${pos.x - (isHovering ? 22 : 16)}px, ${pos.y - (isHovering ? 22 : 16)}px)`,
          opacity: 0.7,
        }}
      />
      {/* Inner dot */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-[9999] rounded-full bg-accent transition-[width,height,opacity] duration-150"
        style={{
          width: isHovering ? 6 : 4,
          height: isHovering ? 6 : 4,
          transform: `translate(${pos.x - (isHovering ? 3 : 2)}px, ${pos.y - (isHovering ? 3 : 2)}px)`,
          opacity: 0.9,
          boxShadow: "0 0 8px oklch(0.77 0.24 195 / 0.8)",
        }}
      />
    </>
  );
}

// ── Main App ───────────────────────────────────────────────
export default function App() {
  // Force dark mode on mount — this portfolio is dark-theme only
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    // Outer wrapper — dark background, overflow hidden for diagonal effects
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Custom cursor — hidden on touch devices */}
      <div className="hidden lg:block">
        <CustomCursor />
      </div>

      {/* ── Navigation ─────────────────────────────────────── */}
      <Navbar />

      {/* ── Main Content ───────────────────────────────────── */}
      <main>
        {/* 1. Hero — full-screen with animated name & tagline */}
        <section id="hero">
          <Hero />
        </section>

        {/* 2. About — bio with creative asymmetric layout */}
        <section id="about">
          <About />
        </section>

        {/* 3. Skills — visual skill bars + icon grid */}
        <section id="skills">
          <Skills />
        </section>

        {/* 4. Projects — filterable cards with hover overlays */}
        <section id="projects">
          <Projects />
        </section>

        {/* 5. Experience — vertical animated timeline */}
        <section id="experience">
          <Experience />
        </section>

        {/* 6. Contact — links and minimal contact form */}
        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <Footer />
    </div>
  );
}
