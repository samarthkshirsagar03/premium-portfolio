// ============================================================
// Experience Component
// Vertical animated timeline of work history.
// EDIT: Update portfolioData.experience to change content.
// ============================================================

import { Briefcase, Calendar, MapPin } from "lucide-react";
import { motion } from "motion/react";
import portfolioData from "../data/portfolioData";
import { useAnimationInView } from "../hooks/useAnimationInView";
import type { ExperienceItem } from "../types/portfolio";

// Employment type badge colors
const typeColors: Record<string, string> = {
  "Full-time": "text-accent border-accent/30 bg-accent/5",
  "Part-time": "text-primary border-primary/30 bg-primary/5",
  Contract: "text-yellow-400 border-yellow-400/30 bg-yellow-400/5",
  Freelance: "text-purple-400 border-purple-400/30 bg-purple-400/5",
  Internship: "text-green-400 border-green-400/30 bg-green-400/5",
};

function TimelineEntry({
  item,
  index,
  isLast,
  inView,
}: {
  item: ExperienceItem;
  index: number;
  isLast: boolean;
  inView: boolean;
}) {
  const colorClass =
    typeColors[item.type] ?? "text-muted-foreground border-border";

  return (
    <div className="relative flex gap-6 lg:gap-10">
      {/* Timeline spine — left vertical line + dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 + index * 0.15 }}
          className="relative w-4 h-4 rounded-full border-2 border-primary bg-background z-10 mt-1 flex-shrink-0"
        >
          <div className="absolute inset-1 rounded-full bg-primary" />
        </motion.div>
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.3 + index * 0.15,
              ease: "easeOut",
            }}
            className="w-px flex-1 bg-gradient-to-b from-primary/40 to-transparent origin-top mt-2 min-h-[60px]"
          />
        )}
      </div>

      {/* Entry card */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{
          duration: 0.65,
          delay: 0.15 + index * 0.15,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`flex-1 pb-10 ${isLast ? "" : ""}`}
        data-ocid={`experience-entry-${item.id}`}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-bold text-lg text-foreground leading-tight mb-0.5 truncate">
              {/* EDIT: Role from portfolioData.experience[].role */}
              {item.role}
            </h3>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-body font-semibold text-primary">
                {/* EDIT: Company from portfolioData.experience[].company */}
                {item.company}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${colorClass}`}
              >
                {item.type}
              </span>
            </div>
          </div>
        </div>

        {/* Meta row — dates & location */}
        <div className="flex flex-wrap gap-4 mb-4 text-muted-foreground text-sm">
          <span className="flex items-center gap-1.5">
            <Calendar size={12} />
            {/* EDIT: Dates from portfolioData.experience[].startDate / endDate */}
            {item.startDate} — {item.endDate}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={12} />
            {/* EDIT: Location from portfolioData.experience[].location */}
            {item.location}
          </span>
        </div>

        {/* Description */}
        <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
          {/* EDIT: Description from portfolioData.experience[].description */}
          {item.description}
        </p>

        {/* Highlights */}
        <ul className="space-y-2 mb-5">
          {/* EDIT: Highlights from portfolioData.experience[].highlights */}
          {item.highlights.map((highlight) => (
            <li
              key={highlight.slice(0, 30)}
              className="flex items-start gap-2.5 text-sm font-body text-foreground/80"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
              {highlight}
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {/* EDIT: Technologies from portfolioData.experience[].technologies */}
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-muted/50 text-muted-foreground border border-border/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const { ref, inView } = useAnimationInView<HTMLDivElement>({
    threshold: 0.06,
  });

  return (
    <section className="py-28 bg-background relative overflow-hidden">
      {/* Subtle left-side glow */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-96 bg-primary/5 blur-3xl rounded-full pointer-events-none"
      />

      <div ref={ref} className="content-container relative z-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="mono-label text-accent">04 /</span>
          <span className="mono-label">Experience &amp; Research</span>
          <div className="flex-1 h-px bg-border/40 max-w-xs" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="section-heading text-3xl lg:text-5xl mb-4"
        >
          Experience &amp; <span className="gradient-text">Research</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="text-muted-foreground font-body text-base lg:text-lg max-w-xl mb-16"
        >
          <Briefcase
            size={16}
            className="inline mr-2 text-muted-foreground/60"
          />
          {portfolioData.experience.length} roles across internships, research,
          and campus organizations.
          {/* EDIT: Customize this summary */}
        </motion.p>

        {/* Timeline */}
        <div className="max-w-3xl">
          {/* EDIT: Timeline entries come from portfolioData.experience */}
          {portfolioData.experience.map((item, i) => (
            <TimelineEntry
              key={item.id}
              item={item}
              index={i}
              isLast={i === portfolioData.experience.length - 1}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
