"use client";

import { motion, useReducedMotion } from "motion/react";
import { MapPin, GraduationCap, Mail, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { personalInfo } from "@/data/personal";

// Sticky intro column of the home index: photo, name, one-line pitch,
// what I am doing now, and where to reach me. No card, no badge pill.
export default function Hero() {
  const reduceMotion = useReducedMotion();
  const nameWords = `${personalInfo.firstName} ${personalInfo.lastName}`.split(" ");

  return (
    <div>
      {personalInfo.avatarPath ? (
        <div className="rounded-t-full rounded-b-3xl overflow-hidden border border-outline-variant/60 mb-8 max-w-[300px]">
          <img
            src={personalInfo.avatarPath}
            alt={`${personalInfo.firstName} ${personalInfo.lastName}`}
            className="w-full h-[380px] object-cover object-top"
          />
        </div>
      ) : null}

      <h1 className="font-display text-5xl sm:text-6xl font-semibold tracking-tight text-on-surface leading-[1.05] mb-4">
        {nameWords.map((word, i) =>
          reduceMotion ? (
            <span key={i} className="inline-block mr-[0.28em]">
              {word}
            </span>
          ) : (
            <motion.span
              key={i}
              className="inline-block mr-[0.28em]"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.08 * i,
                duration: 0.5,
                ease: [0.22, 0.61, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          )
        )}
      </h1>

      <p className="text-lg text-on-surface-variant leading-relaxed mb-4 max-w-[46ch]">
        B.Tech CSE student at Bhabha University, Bhopal, currently a Machine
        Learning Intern at Saiket.
      </p>

      <p className="text-base text-on-surface-variant leading-relaxed mb-6 max-w-[46ch]">
        I like the unglamorous half of machine learning — cleaning messy data
        — and the part where a model has to hold up on cases it has never seen.
      </p>

      <p className="font-mono text-xs text-primary mb-8">
        Now — rebuilding the churn model by hand; learning gradient boosting.
      </p>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        <a
          href="#contact"
          className="bg-primary text-surface hover:bg-accent-hover transition-[background-color] duration-200 px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 active:scale-[0.98]"
        >
          <Mail className="h-4 w-4" />
          <span>Contact</span>
        </a>
        {personalInfo.resumeFileName ? (
          <a
            href={`/${personalInfo.resumeFileName}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-outline-variant hover:border-primary text-on-surface hover:text-primary px-5 py-2.5 rounded-lg text-sm font-medium transition-[border-color,color] duration-200 flex items-center gap-2 active:scale-[0.98]"
          >
            <span>Resume</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        ) : null}
        {personalInfo.githubUrl ? (
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 text-outline hover:text-primary transition-colors rounded-lg border border-outline-variant hover:border-primary"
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
            className="p-2.5 text-outline hover:text-primary transition-colors rounded-lg border border-outline-variant hover:border-primary"
            title="LinkedIn Profile"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
        ) : null}
      </div>

      <div className="space-y-2 text-sm text-on-surface-variant border-t border-outline-variant/30 pt-5">
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary shrink-0" />
          {personalInfo.location}
        </p>
        <p className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-primary shrink-0" />
          {personalInfo.degree} (Expected 2029)
        </p>
        <p className="text-primary">Open to ML internships</p>
      </div>
    </div>
  );
}
