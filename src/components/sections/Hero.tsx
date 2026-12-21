"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/personal";
import TextRotate from "@/components/ui/text-rotate";
import { Magnetic } from "@/components/ui/magnetic";

// Hero v6 (approved preview): two-line name with a serif-italic second
// line, proof strip with Soban's real numbers, clean photo frame with
// caption. Text is his own; only the style changed.
const ROLES = ["Machine Learning Intern", "CS Student", "Data Science Learner"];

const PROOF = [
  { big: "77.64", suffix: "%", label: "Churn model accuracy" },
  { big: "95.79", suffix: "%", label: "Loan model accuracy" },
  { big: "01", suffix: ".", label: "ML internship" },
  { big: "2029", suffix: "", label: "B.Tech CSE, expected" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    setFinePointer(
      window.matchMedia("(pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const contactButton = (
    <a
      href="#contact"
      className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-on-surface px-7 py-3.5 sm:flex-none text-[15px] font-semibold text-surface transition-opacity duration-200 hover:opacity-90 active:scale-[0.98]"
    >
      <span>Contact</span>
      <ArrowRight className="h-4 w-4" />
    </a>
  );

  return (
    <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[minmax(0,1fr)_340px] md:gap-16">
      <div className="min-w-0">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-outline-variant px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-on-surface-variant">
          <span className="h-[7px] w-[7px] rounded-full bg-primary" aria-hidden="true" />
          Open to ML internships
        </span>
        <p className="mb-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant">
          <span className="inline-block h-2 w-2 shrink-0 bg-primary" aria-hidden="true" />
          Machine Learning · Data Science · Bhopal
        </p>

        <h1 className="font-display text-[clamp(3.5rem,11vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-on-surface">
          Soban
          <br />
          <span className="font-serif-accent font-normal tracking-[-0.02em]">Ahmad</span>
          <span className="text-primary">.</span>
        </h1>

        <p className="mt-7 flex flex-wrap items-baseline gap-x-2.5 text-xl text-on-surface-variant sm:text-2xl">
          <span>Currently —</span>
          {reduceMotion ? (
            <span className="font-semibold text-primary">Machine Learning Intern</span>
          ) : (
            <TextRotate
              texts={ROLES}
              rotationInterval={3500}
              mainClassName="font-semibold text-primary whitespace-nowrap"
              animatePresenceMode="popLayout"
            />
          )}
        </p>

        <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-on-surface-variant sm:text-lg">
          B.Tech CSE student at{" "}
          <span className="font-medium text-on-surface">Bhabha University, Bhopal</span>,
          currently a Machine Learning Intern at{" "}
          <span className="font-medium text-on-surface">SaiKet</span>.
          <span className="hidden sm:inline">
            {" "}
            I like the unglamorous half of machine learning — cleaning messy data —
            and the part where a model has to hold up on cases it has never seen.
          </span>
        </p>

        <p className="mt-6 flex items-start gap-3 text-sm text-on-surface-variant sm:items-center">
          <span className="relative mt-1.5 flex h-2 w-2 shrink-0 sm:mt-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span>
            <span className="font-medium text-on-surface">Now</span> — churn model final
            with a live demo; deep learning theory done, implementation next with
            PyTorch.
          </span>
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          {finePointer ? <Magnetic>{contactButton}</Magnetic> : contactButton}
          {personalInfo.resumeFileName ? (
            <a
              href={`/${personalInfo.resumeFileName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-outline px-6 py-3.5 sm:flex-none text-[15px] font-medium text-on-surface transition-[border-color,color] duration-200 hover:border-primary hover:text-primary active:scale-[0.98]"
            >
              <span>Resume</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          ) : null}
          <span className="ml-1 flex items-center gap-5 font-mono text-xs uppercase tracking-[0.08em]">
            {personalInfo.githubUrl ? (
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 py-2 text-on-surface-variant transition-colors hover:text-primary"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {personalInfo.linkedinUrl ? (
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 py-2 text-on-surface-variant transition-colors hover:text-primary"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </span>
        </div>

        <div className="mt-12 grid grid-cols-2 border-y border-outline-variant lg:grid-cols-4">
          {PROOF.map((item, i) => (
            <div
              key={item.label}
              className={`px-5 py-5 ${i > 0 ? "border-l border-outline-variant" : ""} ${
                i === 2 ? "max-lg:border-l-0 max-lg:border-t max-lg:border-outline-variant" : ""
              } ${i === 3 ? "max-lg:border-t max-lg:border-outline-variant" : ""}`}
            >
              <p className="font-display text-3xl font-semibold tracking-tight text-on-surface">
                {item.big}
                <span className="text-primary">{item.suffix}</span>
              </p>
              <p className="mt-1 text-[13px] text-on-surface-variant">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {personalInfo.avatarPath ? (
        <div className="mx-auto w-full max-w-[340px] md:mx-0">
          <Image
            src={personalInfo.avatarPath}
            alt={`${personalInfo.firstName} ${personalInfo.lastName}`}
            width={680}
            height={880}
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 340px, 340px"
            className="h-[330px] w-full rounded-[18px] border border-outline-variant object-cover object-top sm:h-[440px]"
          />
          <div className="mt-3.5 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-on-surface-variant">
            <span>Bhopal, India</span>
            <span className="font-medium text-primary">● Open to ML internships</span>
          </div>
          <div className="mt-5 border-t border-outline-variant pt-4 text-sm leading-relaxed text-on-surface-variant">
            <p className="font-medium text-on-surface">{personalInfo.degree}</p>
            <p>Bhabha University · Expected 2029</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
