// ============================================================
// Navbar Component
// Sticky top navbar with smooth scroll links and active section highlighting.
// EDIT: Update navLinks array to match your section IDs.
// ============================================================

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import portfolioData from "../data/portfolioData";
import { useScrollSpy } from "../hooks/useScrollSpy";

// EDIT: Navigation links — id must match the section element's id in App.tsx
const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const SECTION_IDS = navLinks.map((l) => l.href.replace("#", ""));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS, 100);

  // Add shadow + blur when scrolled past hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        data-ocid="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-card/90 backdrop-blur-lg border-b border-border/50 shadow-elevated"
            : "bg-transparent"
        }`}
      >
        <nav className="content-container flex items-center justify-between h-16 lg:h-20">
          {/* Logo / Name */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex flex-col leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            aria-label="Back to top"
          >
            <span className="font-display font-bold text-base lg:text-lg text-foreground tracking-tight group-hover:text-primary transition-colors duration-200">
              {/* EDIT: Replace with your name or logo */}
              {portfolioData.personal.name}
            </span>
            <span className="mono-label text-[10px] text-muted-foreground/70 group-hover:text-accent transition-colors duration-200">
              {/* EDIT: Replace with your subtitle */}
              {portfolioData.personal.title}
            </span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeId === link.href.replace("#", "");
              return (
                <li key={link.href}>
                  <button
                    type="button"
                    data-ocid={`nav-link-${link.label.toLowerCase()}`}
                    onClick={() => scrollTo(link.href)}
                    className={`relative font-body text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm group ${
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.label}
                    {/* Active underline indicator */}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              type="button"
              data-ocid="nav-cta"
              onClick={() => scrollTo("#contact")}
              className="relative px-5 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold font-body hover:bg-primary/20 hover:border-primary/60 transition-all duration-200 hover:shadow-glow-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-glow"
            >
              Get In Touch
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            data-ocid="nav-mobile-toggle"
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-card/95 backdrop-blur-xl border-b border-border/50 md:hidden"
            data-ocid="nav-mobile-menu"
          >
            <ul className="flex flex-col px-6 py-6 gap-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className={`w-full text-left text-lg font-display font-semibold py-2 transition-colors ${
                      activeId === link.href.replace("#", "")
                        ? "text-primary"
                        : "text-foreground hover:text-accent"
                    }`}
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.06 }}
              >
                <button
                  type="button"
                  onClick={() => scrollTo("#contact")}
                  className="w-full mt-2 py-3 rounded-xl bg-primary text-primary-foreground font-semibold font-body hover:brightness-110 transition-all"
                >
                  Get In Touch
                </button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
