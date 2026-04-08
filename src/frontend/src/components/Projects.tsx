// ============================================================
// Projects Component
// Filterable project cards with hover overlays and links.
// EDIT: Update portfolioData.projects to change project data.
// ============================================================

import { ExternalLink, Github, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import portfolioData from "../data/portfolioData";
import { useAnimationInView } from "../hooks/useAnimationInView";
import type { Project } from "../types/portfolio";

// All unique categories derived from project data + "All"
function useCategories(): string[] {
  return useMemo(() => {
    const cats = portfolioData.projects.map((p) => p.category);
    return ["All", ...Array.from(new Set(cats))];
  }, []);
}

// Individual project card
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      data-ocid={`project-card-${project.id}`}
      className="group relative rounded-2xl overflow-hidden border border-border/40 bg-card hover:border-border/70 hover:shadow-card-premium transition-all duration-300 cursor-glow"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Project image / placeholder */}
      <div className="relative aspect-video bg-muted/40 overflow-hidden">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          // Placeholder gradient with project initials
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, var(--card), color-mix(in oklch, var(--accent) 12%, var(--card)))",
            }}
          >
            <span className="hero-text text-4xl text-foreground/20">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}

        {/* Hover overlay with links */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-background/85 backdrop-blur-sm flex items-center justify-center gap-4"
            >
              {project.liveUrl && (
                <a
                  data-ocid={`project-live-${project.id}`}
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={`View ${project.title} live`}
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  data-ocid={`project-github-${project.id}`}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/70 text-foreground text-sm font-semibold hover:border-accent/50 hover:text-accent transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <Github size={14} />
                  Code
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/90 text-primary-foreground text-[10px] font-mono font-semibold">
            <Star size={9} className="fill-current" />
            Featured
          </div>
        )}

        {/* Year badge */}
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-background/70 backdrop-blur-sm mono-label text-[10px]">
          {project.year}
        </div>
      </div>

      {/* Card body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-semibold text-base text-foreground group-hover:text-accent transition-colors duration-200 min-w-0 truncate">
            {project.title}
          </h3>
          <span className="mono-label text-[9px] px-2 py-0.5 rounded-full border border-accent/30 text-accent flex-shrink-0">
            {project.category}
          </span>
        </div>

        <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech stack tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[10px] font-mono bg-muted/60 text-muted-foreground"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2 py-0.5 rounded text-[10px] font-mono text-muted-foreground/60">
              +{project.tech.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { ref, inView } = useAnimationInView<HTMLDivElement>({
    threshold: 0.05,
  });
  const categories = useCategories();
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? portfolioData.projects
        : portfolioData.projects.filter((p) => p.category === activeCategory),
    [activeCategory],
  );

  return (
    <section className="py-28 bg-card relative overflow-hidden">
      {/* Diagonal top */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-16 bg-background"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 30%, 0 100%)" }}
      />

      <div ref={ref} className="content-container relative z-10 pt-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="mono-label text-accent">03 /</span>
          <span className="mono-label">Selected Projects</span>
          <div className="flex-1 h-px bg-border/40 max-w-xs" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="section-heading text-3xl lg:text-5xl mb-4"
        >
          Work That <span className="primary-highlight">Matters</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="text-muted-foreground font-body text-base lg:text-lg max-w-xl mb-10"
        >
          A selection of projects I've built — from hackathon prototypes and
          class assignments to tools I actually use every day.
          {/* EDIT: Update this subtitle */}
        </motion.p>

        {/* Category filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          data-ocid="projects-filter"
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {/* EDIT: Categories are auto-generated from portfolioData.projects[].category */}
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              data-ocid={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium font-body transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-glow-gold"
                  : "border border-border/50 text-muted-foreground hover:border-border hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div
            data-ocid="projects-empty"
            className="text-center py-20 text-muted-foreground font-body"
          >
            No projects in this category yet.
          </div>
        )}
      </div>

      {/* Diagonal bottom */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-16 bg-background"
        style={{ clipPath: "polygon(0 70%, 100% 0, 100% 100%, 0 100%)" }}
      />
    </section>
  );
}
