// ============================================================
// About Component
// Creative asymmetric bio layout with stats and subtle motion.
// EDIT: Update portfolioData.personal to change content.
// ============================================================

import { motion } from "motion/react";
import portfolioData from "../data/portfolioData";
import { useAnimationInView } from "../hooks/useAnimationInView";

// EDIT: Update these stats to reflect your actual numbers
const stats = [
  { value: "3.8", label: "GPA / 4.0" },
  { value: "3", label: "Hackathons Won" },
  { value: "12+", label: "Projects Built" },
  { value: "4", label: "Clubs & Orgs" },
];

// EDIT: Update these interests/facts
const interests = [
  "Hackathons",
  "Open Source",
  "Research",
  "Competitive Programming",
  "Tech Clubs",
  "Machine Learning",
];

export default function About() {
  const { personal } = portfolioData;
  const { ref: sectionRef, inView } = useAnimationInView<HTMLDivElement>({
    threshold: 0.1,
  });

  return (
    <section className="py-28 bg-card relative overflow-hidden">
      {/* Subtle diagonal divider at top */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-16 bg-background"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 30%)" }}
      />

      <div ref={sectionRef} className="content-container relative z-10 pt-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="mono-label text-accent">01 /</span>
          <span className="mono-label">About Me</span>
          <div className="flex-1 h-px bg-border/40 max-w-xs" />
        </motion.div>

        {/* Asymmetric 2-col layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 lg:gap-24 items-start">
          {/* Left — Bio text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="section-heading text-3xl lg:text-5xl leading-tight mb-8"
            >
              I learn fast, build{" "}
              <span className="gradient-text">fearlessly</span>,
              <br className="hidden lg:block" /> and ship things that{" "}
              <em className="not-italic text-primary">matter</em>.
              {/* EDIT: Update this headline to reflect your personal brand */}
            </motion.h2>

            {/* Bio paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="space-y-4 text-muted-foreground font-body text-base lg:text-lg leading-relaxed max-w-2xl"
            >
              {/* EDIT: Update bio in portfolioData.personal.bio */}
              {personal.bio
                .split("\n")
                .filter(Boolean)
                .map((paragraph) => (
                  <p key={paragraph.slice(0, 20)}>{paragraph.trim()}</p>
                ))}
            </motion.div>

            {/* Interest tags */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-wrap gap-2 mt-8"
            >
              <span className="mono-label text-[10px] mr-2 self-center">
                Interests:
              </span>
              {/* EDIT: Update interests array above */}
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 rounded-full text-xs font-body font-medium border border-border/50 bg-background/60 text-muted-foreground hover:border-accent/50 hover:text-accent transition-all duration-200 cursor-default"
                >
                  {interest}
                </span>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                data-ocid="about-resume-link"
                href={portfolioData.contact.resumeUrl ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-primary/40 text-primary text-sm font-semibold font-body hover:bg-primary/10 hover:border-primary/70 transition-all duration-200 focus-visible:outline-none"
              >
                {/* EDIT: Update resumeUrl in portfolioData.contact */}
                Download Resume
              </a>
              <button
                type="button"
                data-ocid="about-contact-cta"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center gap-2 px-6 py-3 rounded-full text-accent border border-accent/30 text-sm font-semibold font-body hover:bg-accent/8 hover:border-accent/60 transition-all duration-200 focus-visible:outline-none"
              >
                Say Hello →
              </button>
            </motion.div>
          </div>

          {/* Right — Stats panel */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-72 xl:w-80"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* EDIT: Update stats array above */}
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  className="p-5 rounded-2xl border border-border/50 bg-background/60 backdrop-blur-sm hover:border-primary/40 hover:bg-background/80 transition-all duration-300 group cursor-default"
                >
                  <div className="hero-text text-3xl text-primary mb-1 group-hover:text-accent transition-colors duration-200">
                    {stat.value}
                  </div>
                  <div className="mono-label text-[10px] text-muted-foreground/80">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Location card */}
            <div className="p-5 rounded-2xl border border-border/40 bg-background/40 backdrop-blur-sm">
              <div className="mono-label text-[10px] mb-2 text-accent">
                Based In
              </div>
              {/* EDIT: Location updates from portfolioData.personal.location */}
              <div className="font-display font-semibold text-sm text-foreground">
                {personal.location}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle diagonal divider at bottom */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-16 bg-background"
        style={{ clipPath: "polygon(0 70%, 100% 0, 100% 100%, 0 100%)" }}
      />
    </section>
  );
}
