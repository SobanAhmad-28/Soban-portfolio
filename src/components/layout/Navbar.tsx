"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import LetterSwapForward from "@/components/ui/letter-swap";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/data/personal";

const navLinks = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Education", href: "/#education", id: "education" },
  { label: "Portfolio", href: "/#projects", id: "projects" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.25, rootMargin: "-70px 0px -40% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Esc closes the mobile menu; focus stays on the menu button, which is
  // never unmounted, so focus returns there naturally.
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
          ? "bg-surface/90 backdrop-blur-md border-b border-outline-variant/60 shadow-xs"
          : "bg-surface/75 backdrop-blur-xs border-b border-outline-variant/30"
      )}
    >
      <div
        className="absolute bottom-0 left-0 h-0.5 bg-primary w-full"
        style={{ transform: `scaleX(${scrollProgress})`, transformOrigin: "left" }}
      />
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-4 sm:px-6 h-16">
        <Link href="/#home" className="font-display text-lg font-bold tracking-tight text-on-surface hover:text-primary transition-colors">
          Soban<span className="text-primary">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-3 lg:gap-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                className={cn(
                  "text-xs lg:text-sm transition-colors pb-1 border-b-2",
                  isActive
                    ? "text-primary font-semibold border-primary"
                    : "text-on-surface-variant hover:text-on-surface border-transparent"
                )}
              >
                <LetterSwapForward label={link.label} />
              </Link>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-2">
          {personalInfo.githubUrl ? (
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-on-surface-variant hover:text-primary transition-[color,transform] duration-[160ms] active:scale-95 rounded border border-transparent hover:border-outline-variant"
              title="GitHub Profile"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          ) : null}
          {personalInfo.linkedinUrl ? (
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-on-surface-variant hover:text-primary transition-[color,transform] duration-[160ms] active:scale-95 rounded border border-transparent hover:border-outline-variant"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          ) : null}
          {personalInfo.resumeFileName ? (
            <a
              href={`/${personalInfo.resumeFileName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-surface hover:bg-accent-hover px-3 py-1.5 rounded text-xs font-medium transition-[background-color,transform] duration-[160ms] active:scale-[0.98] flex items-center gap-1.5 shadow-xs"
            >
              <span>Resume</span>
              <ArrowDown className="h-3 w-3" />
            </a>
          ) : null}
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-3.5 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-[color,background-color,transform] duration-[160ms] active:scale-95"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="md:hidden border-t border-outline-variant/40 bg-surface px-4 py-4"
          >
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "px-3 py-3.5 text-sm rounded transition-colors",
                  activeSection === link.id
                    ? "text-primary bg-primary-light font-semibold"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {personalInfo.resumeFileName && (
            <a
              href={`/${personalInfo.resumeFileName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 bg-primary text-surface text-center py-3 min-h-11 text-sm rounded flex items-center justify-center gap-1.5 transition-[background-color,transform] duration-[160ms] active:scale-[0.98]"
            >
              <span>Resume</span>
              <ArrowDown className="h-3 w-3" />
            </a>
          )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
