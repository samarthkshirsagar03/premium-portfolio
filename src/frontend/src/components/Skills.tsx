// ============================================================
// Skills Component
// Visual skill bars grouped by category with animated fill.
// EDIT: Update portfolioData.skills to change skill data.
// ============================================================

import { motion } from "motion/react";
import portfolioData from "../data/portfolioData";
import { useAnimationInView } from "../hooks/useAnimationInView";
import type { SkillCategory } from "../types/portfolio";

// Single skill bar row
function SkillBar({
  name,
  level,
  delay,
  inView,
}: {
  name: string;
  level: number;
  delay: number;
  inView: boolean;
}) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-body text-sm font-medium text-foreground/90 group-hover:text-foreground transition-colors">
          {name}
        </span>
        <span className="mono-label text-[10px] text-muted-foreground">
          {level}%
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-border/30 overflow-hidden">
        <motion.div
          className="h-full rounded-full origin-left"
          style={{
            background: "linear-gradient(90deg, var(--primary), var(--accent))",
          }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{
            duration: 1.0,
            delay,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      </div>
    </div>
  );
}

// Category card with all skills inside
function SkillCategoryCard({
  category,
  index,
  inView,
}: {
  category: SkillCategory;
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: 0.1 + index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="p-6 rounded-2xl border border-border/40 bg-card hover:border-border/70 transition-all duration-300 hover:shadow-card-premium cursor-glow"
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-5 rounded-full bg-gradient-to-b from-primary to-accent" />
        <h3 className="font-display font-semibold text-base text-foreground">
          {/* EDIT: Category name comes from portfolioData.skills[i].category */}
          {category.category}
        </h3>
      </div>

      {/* Skill bars */}
      <div className="space-y-4">
        {category.skills.map((skill, si) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            delay={0.2 + index * 0.12 + si * 0.06}
            inView={inView}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { ref, inView } = useAnimationInView<HTMLDivElement>({
    threshold: 0.08,
  });

  return (
    <section className="py-28 bg-background relative overflow-hidden">
      {/* Decorative background accent */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/4 blur-3xl pointer-events-none"
      />

      <div ref={ref} className="content-container relative z-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="mono-label text-accent">02 /</span>
          <span className="mono-label">Skills & Expertise</span>
          <div className="flex-1 h-px bg-border/40 max-w-xs" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="section-heading text-3xl lg:text-5xl mb-4"
        >
          My <span className="accent-highlight">Toolkit</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="text-muted-foreground font-body text-base lg:text-lg max-w-xl mb-14"
        >
          Tools and technologies I work with daily to ship great products.
          {/* EDIT: Update this subtitle to match your background */}
        </motion.p>

        {/* Skills grid — responsive columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* EDIT: Skills data lives in portfolioData.skills */}
          {portfolioData.skills.map((category, i) => (
            <SkillCategoryCard
              key={category.category}
              category={category}
              index={i}
              inView={inView}
            />
          ))}
        </div>

        {/* Bottom highlight row — tech logos as text badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 pt-10 border-t border-border/30 flex flex-wrap gap-3 items-center"
        >
          <span className="mono-label text-[10px] mr-2">
            Also familiar with:
          </span>
          {/* EDIT: Update this list to your additional technologies */}
          {[
            "Python",
            "Rust",
            "Terraform",
            "Kubernetes",
            "Supabase",
            "tRPC",
            "Zod",
            "Vitest",
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-full text-xs font-mono text-muted-foreground border border-border/30 hover:border-primary/40 hover:text-primary transition-all duration-200 cursor-default"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
