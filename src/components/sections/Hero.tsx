"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { MapPin, GraduationCap, Mail, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { personalInfo } from "@/data/personal";
import SplitText from "@/components/ui/split-text";
import GlowFrame from "@/components/ui/glow-frame";
import TextRotate from "@/components/ui/text-rotate";
import { Magnetic } from "@/components/ui/magnetic";

// Standalone hero: photo on the left, intro on the right. The projects
// used to sit directly beside the photo in a sticky two-column index and
// read as unorganised, so the hero now stands on its own and Selected
// work is a full-width section below it. No card, no badge pill.
// The name reveal (React Bits SplitText) waits for the preloader to lift,
// so there is no hard cut; reduced motion renders the name statically.
const ROLES = ["Machine Learning Intern", "CS Student", "Data Science Learner"];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [heroReady, setHeroReady] = useState(false);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    setFinePointer(
      window.matchMedia("(pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem("soban-preloader-shown") === "1";
    } catch {
      alreadyShown = false;
    }
    if (alreadyShown) {
      setHeroReady(true);
      return;
    }
    const onDone = () => setHeroReady(true);
    window.addEventListener("preloader-done", onDone);
    const fallback = setTimeout(() => setHeroReady(true), 3500);
    return () => {
      window.removeEventListener("preloader-done", onDone);
      clearTimeout(fallback);
    };
  }, []);

  const contactButton = (
    <a
      href="#contact"
      className="bg-on-surface text-surface hover:opacity-90 transition-opacity duration-200 px-5 sm:px-6 py-3 min-h-12 rounded-full text-sm font-semibold flex items-center gap-2 active:scale-[0.98]"
    >
      <Mail className="h-4 w-4" />
      <span>Contact</span>
    </a>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-8 md:gap-14 items-start">
      {personalInfo.avatarPath ? (
        <GlowFrame className="md:order-2 max-w-[240px] sm:max-w-[300px] mx-auto md:mx-0 md:ml-auto w-full">
          <Image
            src={personalInfo.avatarPath}
            alt={`${personalInfo.firstName} ${personalInfo.lastName}`}
            width={600}
            height={900}
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 240px, 300px"
            className="w-full h-[300px] sm:h-[380px] object-cover object-top"
          />
        </GlowFrame>
      ) : null}

      <div>
      <p className="font-mono text-xs tracking-[0.2em] text-on-surface-variant mb-4 flex items-center gap-2.5"><span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />MACHINE LEARNING · DATA SCIENCE · BHOPAL</p>
      {reduceMotion ? (
        <h1 className="font-display text-[clamp(2.75rem,12vw,3.75rem)] font-bold tracking-tight text-on-surface leading-[1.05] mb-4">
          Soban Ahmad
        </h1>
      ) : heroReady ? (
        <SplitText
          text="Soban Ahmad"
          tag="h1"
          className="font-display text-[clamp(2.75rem,12vw,3.75rem)] font-bold tracking-tight text-on-surface leading-[1.05] mb-4"
          splitType="words, chars"
          trigger="load"
          delay={15}
          duration={0.7}
          ease="power3.out"
        />
      ) : (
        <h1
          aria-hidden="true"
          className="font-display text-[clamp(2.75rem,12vw,3.75rem)] font-bold tracking-tight leading-[1.05] mb-4 invisible"
        >
          Soban Ahmad
        </h1>
      )}

      <p className="mb-4 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-on-surface-variant">
          Currently
        </span>
        <span className="inline-flex items-center border border-primary/40 bg-primary-light rounded-full px-3 py-1.5 min-h-8">
          {reduceMotion ? (
            <span className="font-mono text-xs text-primary">
              Machine Learning Intern
            </span>
          ) : (
            <TextRotate
              texts={ROLES}
              rotationInterval={3500}
              mainClassName="font-mono text-xs text-primary"
              animatePresenceMode="popLayout"
            />
          )}
        </span>
      </p>

      <p className="text-lg text-on-surface-variant leading-relaxed mb-4 max-w-[46ch]">
        B.Tech CSE student at Bhabha University, Bhopal, currently a Machine
        Learning Intern at Saiket.
      </p>

      <p className="text-base text-on-surface-variant leading-relaxed mb-6 max-w-[46ch]">
        I like the unglamorous half of machine learning — cleaning messy data
        — and the part where a model has to hold up on cases it has never seen.
      </p>

      <p className="font-mono text-xs text-primary mb-8">
        Now — churn model final with a live demo; neural networks and perceptron done, deep learning with PyTorch in progress.
      </p>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8">
        {finePointer ? (
          <Magnetic>{contactButton}</Magnetic>
        ) : (
          contactButton
        )}
        {personalInfo.resumeFileName ? (
          <a
            href={`/${personalInfo.resumeFileName}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-outline-variant hover:border-primary text-on-surface hover:text-primary px-3.5 sm:px-5 py-2.5 min-h-11 rounded-lg text-sm font-medium transition-[border-color,color] duration-200 flex items-center gap-2 active:scale-[0.98]"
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
            className="p-2.5 min-h-11 min-w-11 inline-flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors rounded-lg border border-outline-variant hover:border-primary"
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
            className="p-2.5 min-h-11 min-w-11 inline-flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors rounded-lg border border-outline-variant hover:border-primary"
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
          <span>
            {personalInfo.degree}{" "}
            <span className="whitespace-nowrap">(Expected 2029)</span>
          </span>
        </p>
        <p className="text-primary">Open to ML internships</p>
      </div>
      </div>
    </div>
  );
}
