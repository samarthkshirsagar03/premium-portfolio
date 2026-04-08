// ============================================================
// Contact Component
// Minimal contact section with email/social links.
// EDIT: Update portfolioData.contact to change links.
// ============================================================

import {
  CheckCircle,
  Github,
  Linkedin,
  Mail,
  Send,
  Twitter,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import portfolioData from "../data/portfolioData";
import { useAnimationInView } from "../hooks/useAnimationInView";

// Social links config
const socialLinks = [
  {
    id: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    getHref: () => portfolioData.contact.linkedin ?? "#",
  },
  {
    id: "github",
    icon: Github,
    label: "GitHub",
    getHref: () => portfolioData.contact.github ?? "#",
  },
  {
    id: "twitter",
    icon: Twitter,
    label: "Twitter / X",
    getHref: () => portfolioData.contact.twitter ?? "#",
  },
];

// Simple contact form — opens mail client via mailto
function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Opens the user's mail client with pre-filled subject & body
    // EDIT: This uses mailto — replace with a backend/form service if preferred
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(
      `From: ${form.name} <${form.email}>\n\n${form.message}`,
    );
    window.location.href = `mailto:${portfolioData.contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const isValid =
    form.name.trim() &&
    form.email.includes("@") &&
    form.message.trim().length > 10;

  return (
    <form
      onSubmit={handleSubmit}
      data-ocid="contact-form"
      className="space-y-4"
      noValidate
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="mono-label text-[10px] mb-1.5 block"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            data-ocid="contact-name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded-xl border border-border/50 bg-muted/30 text-foreground font-body text-sm placeholder:text-muted-foreground/40 focus:border-accent/60 focus:bg-muted/50 transition-all duration-200 focus-visible:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mono-label text-[10px] mb-1.5 block"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            data-ocid="contact-email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl border border-border/50 bg-muted/30 text-foreground font-body text-sm placeholder:text-muted-foreground/40 focus:border-accent/60 focus:bg-muted/50 transition-all duration-200 focus-visible:outline-none"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="mono-label text-[10px] mb-1.5 block"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          data-ocid="contact-message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell me about your project or just say hello..."
          className="w-full px-4 py-3 rounded-xl border border-border/50 bg-muted/30 text-foreground font-body text-sm placeholder:text-muted-foreground/40 focus:border-accent/60 focus:bg-muted/50 transition-all duration-200 focus-visible:outline-none resize-none"
        />
      </div>
      <button
        type="submit"
        data-ocid="contact-submit"
        disabled={!isValid}
        className={`flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold font-body text-sm transition-all duration-300 focus-visible:outline-none ${
          sent
            ? "bg-green-500/20 border border-green-500/40 text-green-400 cursor-default"
            : isValid
              ? "bg-primary text-primary-foreground hover:brightness-110 hover:shadow-glow-gold"
              : "bg-muted/40 border border-border/30 text-muted-foreground/50 cursor-not-allowed"
        }`}
      >
        {sent ? (
          <>
            <CheckCircle size={16} />
            Message Sent!
          </>
        ) : (
          <>
            <Send size={15} />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}

export default function Contact() {
  const { ref, inView } = useAnimationInView<HTMLDivElement>({
    threshold: 0.08,
  });
  const { contact } = portfolioData;

  return (
    <section className="py-28 bg-card relative overflow-hidden">
      {/* Diagonal top */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-16 bg-background"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 30%)" }}
      />

      {/* Background glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-80 h-80 bg-accent/6 blur-3xl rounded-full pointer-events-none"
      />

      <div ref={ref} className="content-container relative z-10 pt-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="mono-label text-accent">05 /</span>
          <span className="mono-label">Contact</span>
          <div className="flex-1 h-px bg-border/40 max-w-xs" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 items-start">
          {/* Left — CTA copy + social links */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="section-heading text-3xl lg:text-5xl leading-tight mb-6"
            >
              Let's Build <span className="gradient-text">Something</span>{" "}
              Great.
              {/* EDIT: Update this headline */}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-body text-base lg:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md"
            >
              Whether it's a new project, a freelance opportunity, or just a
              conversation — I'd love to hear from you. My inbox is always open.
              {/* EDIT: Customize this message */}
            </motion.p>

            {/* Direct email link */}
            <motion.a
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.22 }}
              data-ocid="contact-email-link"
              href={`mailto:${contact.email}`}
              className="group flex items-center gap-3 mb-10 focus-visible:outline-none"
            >
              <div className="p-2.5 rounded-xl border border-border/50 bg-background/60 group-hover:border-accent/50 group-hover:bg-accent/5 transition-all duration-200">
                <Mail
                  size={18}
                  className="text-muted-foreground group-hover:text-accent transition-colors"
                />
              </div>
              <div>
                <div className="mono-label text-[10px] text-muted-foreground/60 mb-0.5">
                  Email me at
                </div>
                {/* EDIT: Email address from portfolioData.contact.email */}
                <div className="font-body font-medium text-foreground group-hover:text-accent transition-colors">
                  {contact.email}
                </div>
              </div>
            </motion.a>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-3"
            >
              <span className="mono-label text-[10px] text-muted-foreground/60 mr-1">
                Follow:
              </span>
              {/* EDIT: Social links from portfolioData.contact */}
              {socialLinks
                .filter((s) => s.getHref() !== "#")
                .map((social) => (
                  <a
                    key={social.id}
                    data-ocid={`contact-social-${social.id}`}
                    href={social.getHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-3 rounded-xl border border-border/40 bg-background/50 text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all duration-200 focus-visible:outline-none cursor-glow"
                  >
                    <social.icon size={16} />
                  </a>
                ))}
            </motion.div>
          </div>

          {/* Right — Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-7 rounded-2xl border border-border/40 bg-background/60 backdrop-blur-sm hover:border-border/60 transition-all duration-300"
          >
            <h3 className="font-display font-semibold text-base text-foreground mb-1">
              Send a Message
            </h3>
            <p className="mono-label text-[10px] text-muted-foreground/60 mb-6">
              {/* EDIT: Response time message */}I typically respond within 24
              hours.
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
