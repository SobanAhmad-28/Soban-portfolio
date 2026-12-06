import Link from "next/link";
import { personalInfo } from "@/data/personal";

export default function Footer() {
  const currentYear = 2026;
  const hasGithub = !!personalInfo.githubUrl;
  const hasLinkedin = !!personalInfo.linkedinUrl;

  return (
    <footer className="bg-surface border-t border-outline-variant/30 w-full mt-16 md:mt-24">
      <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 pt-16 pb-8">
        <p className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-on-surface leading-none mb-4">
          Let&apos;s talk.
        </p>
        <a
          href={`mailto:${personalInfo.email}`}
          className="font-mono text-sm text-primary hover:text-accent-hover transition-colors"
        >
          {personalInfo.email}
        </a>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-10 border-t border-outline-variant/30">
        {/* Copyright & Typeset */}
        <div className="text-xs text-on-surface-variant text-center md:text-left">
          © {currentYear} {personalInfo.firstName} {personalInfo.lastName}. Typeset in Archivo &amp; Manrope.
        </div>

        {/* Links */}
        <div className="flex items-center gap-6 text-xs">
          {hasGithub && (
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              GitHub
            </a>
          )}
          {hasLinkedin && (
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
          )}
          <Link
            href="/#contact"
            className="text-on-surface-variant hover:text-primary transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Back to Top */}
        <div>
          <Link
            href="/#home"
            className="inline-block text-xs text-outline hover:text-primary transition-[color,transform] duration-[160ms] active:scale-95"
          >
            <span>Top</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
