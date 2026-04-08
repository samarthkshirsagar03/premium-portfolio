// ============================================================
// Hero Component
// Full-screen hero with animated name/tagline and scroll indicator.
// EDIT: Modify portfolioData.personal to change content.
// ============================================================

import { ArrowDown, Circle, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import portfolioData from "../data/portfolioData";

// Stagger animation variants for Motion
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

// Decorative floating orb in background
function BackgroundOrb({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
    />
  );
}

export default function Hero() {
  const { personal } = portfolioData;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Subtle particle field effect on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Respect prefers-reduced-motion: skip animation entirely if user prefers reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }[] = [];
    const count = 60;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `oklch(0.77 0.24 195 / ${p.opacity})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollDown = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  // Split name for per-word animation
  const nameParts = personal.name.split(" ");

  return (
    <div className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-background">
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        tabIndex={-1}
        className="absolute inset-0 pointer-events-none opacity-60"
      />

      {/* Background gradient orbs */}
      <BackgroundOrb className="w-[600px] h-[600px] -top-32 -right-48 bg-accent/8 animate-parallax-float" />
      <BackgroundOrb className="w-[400px] h-[400px] bottom-20 -left-32 bg-primary/8 animate-parallax-float [animation-delay:2s]" />

      {/* Diagonal grid lines — decorative */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px),
                            linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 content-container pt-24 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Status badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 mb-8"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 bg-card/50 backdrop-blur-sm">
              {/* EDIT: Availability status — update availableForWork in portfolioData */}
              {personal.availableForWork ? (
                <>
                  <Circle
                    size={8}
                    className="fill-green-400 text-green-400 animate-pulse-soft"
                  />
                  <span className="mono-label text-[11px]">
                    Available for work
                  </span>
                </>
              ) : (
                <>
                  <Circle
                    size={8}
                    className="fill-muted-foreground text-muted-foreground"
                  />
                  <span className="mono-label text-[11px]">Not available</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
              <MapPin size={13} />
              <span>{personal.location}</span>
            </div>
          </motion.div>

          {/* Name — very large display text, per-word entrance */}
          <div className="hero-text text-[clamp(3rem,10vw,8rem)] text-foreground mb-2 leading-[0.9]">
            {nameParts.map((word, i) => (
              <motion.span
                key={word}
                variants={itemVariants}
                className="inline-block mr-[0.2em] last:mr-0"
                custom={i}
              >
                {i === nameParts.length - 1 ? (
                  // Last word gets gradient treatment
                  <span className="gradient-text">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </div>

          {/* Title line */}
          <motion.p
            variants={itemVariants}
            className="mono-label text-base mb-6 text-muted-foreground"
          >
            {/* EDIT: Update title in portfolioData.personal.title */}
            {personal.title}
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="font-body text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10"
          >
            {/* EDIT: Update tagline in portfolioData.personal.tagline */}
            {personal.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              data-ocid="hero-cta-projects"
              onClick={scrollToProjects}
              className="group flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold font-body hover:brightness-110 hover:shadow-glow-gold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              View My Work
              <ArrowDown
                size={16}
                className="group-hover:translate-y-1 transition-transform duration-200"
              />
            </button>

            <button
              type="button"
              data-ocid="hero-cta-contact"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-7 py-3.5 rounded-full border border-border/70 text-foreground font-semibold font-body hover:border-accent/60 hover:text-accent hover:bg-accent/5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Let's Talk
            </button>
          </motion.div>

          {/* Floating tech tags — decorative */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-2 mt-12"
          >
            {["React", "TypeScript", "Node.js", "Figma", "PostgreSQL"].map(
              (tag, i) => (
                <span
                  key={tag}
                  className="mono-label text-[10px] px-3 py-1.5 rounded-full border border-border/40 bg-card/30 backdrop-blur-sm hover:border-accent/40 hover:text-accent transition-all duration-200 cursor-default"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {/* EDIT: Update these tech tags to match your stack */}
                  {tag}
                </span>
              ),
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        onClick={scrollDown}
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
      >
        <span className="mono-label text-[10px] tracking-[0.2em]">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.button>
    </div>
  );
}
