// ============================================================
// Footer Component
// Clean, minimal footer with branding and nav links.
// ============================================================

import { Github, Linkedin, Twitter } from "lucide-react";
import { motion } from "motion/react";
import portfolioData from "../data/portfolioData";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    id: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    href: portfolioData.contact.linkedin,
  },
  {
    id: "github",
    icon: Github,
    label: "GitHub",
    href: portfolioData.contact.github,
  },
  {
    id: "twitter",
    icon: Twitter,
    label: "Twitter",
    href: portfolioData.contact.twitter,
  },
].filter((s) => s.href);

const scrollTo = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-card border-t border-border/30 relative overflow-hidden">
      {/* Subtle top glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />

      <div className="content-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-8 items-start mb-10">
          {/* Brand */}
          <div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group text-left focus-visible:outline-none"
              aria-label="Back to top"
            >
              <div className="font-display font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                {/* EDIT: Your name */}
                {portfolioData.personal.name}
              </div>
              <div className="mono-label text-[10px] text-muted-foreground/60">
                {portfolioData.personal.title}
              </div>
            </button>
            <p className="font-body text-sm text-muted-foreground mt-3 max-w-xs leading-relaxed">
              {portfolioData.personal.bioShort}
              {/* EDIT: Short bio from portfolioData.personal.bioShort */}
            </p>
          </div>

          {/* Nav links */}
          <div>
            <div className="mono-label text-[10px] text-muted-foreground/50 mb-4">
              Navigation
            </div>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div>
            <div className="mono-label text-[10px] text-muted-foreground/50 mb-4">
              Connect
            </div>
            <ul className="space-y-2.5">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    data-ocid={`footer-social-${social.id}`}
                    href={social.href ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 font-body text-sm text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none group"
                  >
                    <social.icon
                      size={13}
                      className="group-hover:text-primary transition-colors"
                    />
                    {social.label}
                  </a>
                </li>
              ))}
              {portfolioData.contact.email && (
                <li>
                  <a
                    data-ocid="footer-email"
                    href={`mailto:${portfolioData.contact.email}`}
                    className="font-body text-sm text-muted-foreground hover:text-accent transition-colors focus-visible:outline-none"
                  >
                    {portfolioData.contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-border/20 mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-muted-foreground/50">
          <p className="font-body text-xs">
            © {year}. Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground/70 hover:text-primary transition-colors focus-visible:outline-none"
            >
              caffeine.ai
            </a>
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mono-label text-[10px] hover:text-foreground transition-colors focus-visible:outline-none group flex items-center gap-1.5"
            aria-label="Back to top"
          >
            <motion.span
              animate={{ y: [0, -2, 0] }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              ↑
            </motion.span>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
