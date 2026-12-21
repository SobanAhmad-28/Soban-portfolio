"use client";

import Link from "next/link";
import { ArrowUp, FileText, Mail } from "lucide-react";
import { personalInfo } from "@/data/personal";
import CurrentYear from "@/components/layout/CurrentYear";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import DotName from "@/components/ui/DotName";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Footer() {
  const hasGithub = !!personalInfo.githubUrl;
  const hasLinkedin = !!personalInfo.linkedinUrl;

  return (
    <footer className="w-full border-t border-outline-variant/30 bg-surface-container-lowest mt-16 md:mt-24 pb-[env(safe-area-inset-bottom)]">
      {/* Closing end-card: giant wordmark + email CTA. Deliberately different
          from the Contact heading above ("Let's discuss internships...") so the
          page does not end with two "let's talk" messages stacked together. */}
      <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 pt-14 md:pt-20 pb-12 md:pb-16">
        <DotName />
        {/* Identity line: one line on desktop, wraps cleanly on phones.
            Availability lives here now, so the bottom-bar meta line below
            no longer repeats it. */}
        <p className="mt-5 md:mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm md:text-base text-on-surface-variant">
          <span>AI/ML &amp; Data Science</span>
          <span className="text-primary" aria-hidden="true">·</span>
          <span>B.Tech CSE, Bhabha University, Bhopal</span>
          <span className="text-primary" aria-hidden="true">·</span>
          <span>Open to ML internships</span>
        </p>
        <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-2 sm:gap-3">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[44px] bg-primary hover:bg-accent-hover text-surface rounded-lg text-sm font-medium transition-[background-color,transform] duration-[160ms] active:scale-[0.98]"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="font-mono text-[13px] sm:text-sm">{personalInfo.email}</span>
          </a>
          <CopyEmailButton email={personalInfo.email} />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="w-full border-t border-outline-variant/30">
        <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-10 md:py-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Copyright */}
          <div className="text-xs text-on-surface-variant text-center md:text-left space-y-1.5">
            <p>
              © <CurrentYear /> {personalInfo.firstName} {personalInfo.lastName}. Typeset in Geist &amp; Instrument Serif.
            </p>
            <p>
              {personalInfo.location} · Last updated Dec 2026
            </p>
          </div>

          {/* Icon + text link: icons on their own row and Contact on a
              second row on phones, so the row never crowds;
              one row again from md up. */}
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:justify-center md:gap-3 shrink-0">
            <div className="flex items-center gap-2 md:gap-3">
            {hasGithub && (
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-outline-variant/60 text-on-surface-variant hover:text-primary hover:border-primary transition-[color,border-color,transform] duration-[160ms] active:scale-95"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
            )}
            {hasLinkedin && (
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-outline-variant/60 text-on-surface-variant hover:text-primary hover:border-primary transition-[color,border-color,transform] duration-[160ms] active:scale-95"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            )}
            {personalInfo.resumeFileName ? (
              <a
                href={`/${personalInfo.resumeFileName}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download resume (PDF)"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-outline-variant/60 text-on-surface-variant hover:text-primary hover:border-primary transition-[color,border-color,transform] duration-[160ms] active:scale-95"
              >
                <FileText className="h-5 w-5" aria-hidden="true" />
              </a>
            ) : null}
            </div>
            <span className="hidden md:block w-px h-6 bg-outline-variant/60 mx-1" aria-hidden="true" />
            <div className="flex items-center gap-1">
            <Link
              href="/#contact"
              className="inline-flex items-center min-h-[44px] px-2 text-xs text-on-surface-variant hover:text-primary transition-colors"
            >
              Contact
            </Link>
            </div>
          </div>

          {/* Back to top: a real button, not plain text */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
              if (lenis) lenis.scrollTo(0, { duration: 1.4 });
              else window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-primary text-primary hover:bg-primary hover:text-surface transition-[background-color,color,transform] duration-[160ms] active:scale-95 text-xs font-medium self-center md:self-auto shrink-0 whitespace-nowrap"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
