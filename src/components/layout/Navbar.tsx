"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { Menu, X, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/data/personal";

const navLinks = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Portfolio", href: "/#projects", id: "projects" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Education", href: "/#education", id: "education" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

// Stagger for the full-screen mobile menu. Disabled under
// prefers-reduced-motion, where the menu only fades.
const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.06 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] } },
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasMenuOpenRef = useRef(false);

  // Active section is computed from the live DOM instead of an
  // IntersectionObserver: hydration replaces the server-rendered section
  // nodes after mount, so an observer installed once keeps watching
  // detached nodes and never fires again. Reading the current nodes
  // each time is immune to that. The winner is the section whose top
  // is closest to (but not below) a line just under the header — the
  // nav order and the page order differ (Portfolio sits 2nd on the
  // page), so "last match in nav order" would pick the wrong section.
  useEffect(() => {
    const getActiveSection = () => {
      const line = window.scrollY + 100; // just below the 64px header
      let current = navLinks[0].id;
      let bestTop = -Infinity;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= line && top > bestTop) {
          bestTop = top;
          current = link.id;
        }
      }
      return current;
    };
    const update = () => {
      setIsScrolled(window.scrollY > 20);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);
      setActiveSection(getActiveSection());
    };
    // Recompute on scroll, resize, page load, and once more after layout
    // settles — section tops shift as images and fonts load, so a value
    // computed at mount can go stale before the first scroll.
    update();
    const settleTimer = setTimeout(update, 1000);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    return () => {
      clearTimeout(settleTimer);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("load", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Focus management for the full-screen menu: focus the first link on
  // open (dialog behaviour), return focus to the toggle on close.
  useEffect(() => {
    if (isMobileMenuOpen) {
      firstLinkRef.current?.focus();
    } else if (wasMenuOpenRef.current) {
      menuButtonRef.current?.focus();
    }
    wasMenuOpenRef.current = isMobileMenuOpen;
  }, [isMobileMenuOpen]);

  // Esc closes the mobile menu; focus returns to the menu button via
  // the effect above, which never unmounts the button.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        isScrolled
          ? "border-b border-outline-variant bg-surface/85 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-outline-variant/50 bg-transparent"
      )}
    >
      <div
        className="absolute bottom-0 left-0 h-0.5 bg-primary w-full"
        style={{ transform: `scaleX(${scrollProgress})`, transformOrigin: "left" }}
      />
      <div
        className={cn(
          "relative z-10 mx-auto flex max-w-[1120px] items-center justify-between px-4 sm:px-6 transition-[height] duration-300",
          isScrolled ? "h-14" : "h-16"
        )}
      >
        <Link
          href="/#home"
          aria-label="Soban Ahmad — back to home"
          className="font-display text-[19px] lg:text-[21px] font-black tracking-[-0.03em] leading-none text-on-surface transition-opacity hover:opacity-80 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
        >
          Soban Ahmad<span className="text-primary">.</span>
        </Link>

        <nav className="group/nav hidden md:flex items-center" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative px-2 lg:px-2.5 py-2 text-[11px] lg:text-[12px] font-semibold uppercase tracking-[0.12em] lg:tracking-[0.14em] transition-[color,opacity] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 group-hover/nav:opacity-50 hover:!opacity-100",
                  isActive
                    ? "text-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                )}
              >
                {link.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-1/2 h-0.5 w-3 -translate-x-1/2 rounded-full bg-primary"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <span aria-hidden="true" className="hidden md:block h-6 w-px bg-outline-variant/70" />
          <div className="hidden lg:flex items-center gap-1">
            {personalInfo.githubUrl ? (
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2.5 text-on-surface-variant hover:text-primary transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                title="GitHub Profile"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
            ) : null}
            {personalInfo.linkedinUrl ? (
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2.5 text-on-surface-variant hover:text-primary transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            ) : null}
          </div>
          <ThemeToggle />
          {personalInfo.resumeFileName ? (
            <a
              href={`/${personalInfo.resumeFileName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-10 lg:min-h-11 rounded-full border border-outline-variant px-4 lg:px-5 py-2 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.1em] text-on-surface transition-[border-color,color,transform] duration-[160ms] hover:border-primary hover:text-primary active:scale-[0.98] flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
            >
              <span>Resume</span>
              <ArrowDown className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
            </a>
          ) : null}
        </div>

        <button
          ref={menuButtonRef}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-3.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-[color,background-color,transform] duration-[160ms] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-x-0 top-0 z-0 h-dvh overflow-y-auto bg-surface md:hidden"
          >
            <motion.nav
              variants={reduceMotion ? undefined : listVariants}
              initial="hidden"
              animate="show"
              className="flex flex-col px-6 pt-24"
              aria-label="Mobile"
            >
              {navLinks.map((link, index) => (
                <motion.div key={link.id} variants={reduceMotion ? undefined : itemVariants}>
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-current={activeSection === link.id ? "true" : undefined}
                    className={cn(
                      "flex items-baseline gap-4 border-b border-outline-variant/30 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 rounded-sm",
                      activeSection === link.id ? "text-primary" : "text-on-surface"
                    )}
                  >
                    <span aria-hidden="true" className="font-mono text-xs text-primary/70 w-7 shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[30px] leading-none font-extrabold tracking-tight">
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
            <div className="px-6 pt-6 pb-10">
              {personalInfo.resumeFileName ? (
                <a
                  href={`/${personalInfo.resumeFileName}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-surface text-center py-3.5 min-h-12 text-[13px] font-bold uppercase tracking-[0.1em] rounded-lg flex items-center justify-center gap-2 transition-[background-color,transform] duration-[160ms] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                >
                  <span>Resume</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
              ) : null}
              {personalInfo.githubUrl || personalInfo.linkedinUrl ? (
                <div className="mt-5 flex items-center justify-center gap-2">
                  {personalInfo.githubUrl ? (
                    <a
                      href={personalInfo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="p-3 text-on-surface-variant hover:text-primary transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                    >
                      <GithubIcon className="h-5 w-5" />
                    </a>
                  ) : null}
                  {personalInfo.linkedinUrl ? (
                    <a
                      href={personalInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      className="p-3 text-on-surface-variant hover:text-primary transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                    >
                      <LinkedinIcon className="h-5 w-5" />
                    </a>
                  ) : null}
                </div>
              ) : null}
              <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-on-surface-variant">
                Bhopal, India — Open to ML internships
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
