"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import LetterSwapForward from "@/components/ui/letter-swap";
import { GithubIcon } from "@/components/ui/Icons";

// TrenTorch-style clean cards: thin border, no glow, mono index + tag,
// big metric, hover brightens the border and turns the arrow red.
// Text and numbers are Soban's own, from src/data/projects.ts.
const CARD_META: Record<
  string,
  { tag: string; big: string; bigSuffix: string; metric: string }
> = {
  "smartcart-clustering-system": {
    tag: "In progress",
    big: "Building",
    bigSuffix: ".",
    metric: "No numbers yet — honestly",
  },
  "credit-wise-loan-approval": {
    tag: "Classification",
    big: "95.79",
    bigSuffix: "%",
    metric: "Accuracy · 190 hold-out cases",
  },
  "customer-churn-prediction": {
    tag: "SaiKet internship",
    big: "77.64",
    bigSuffix: "%",
    metric: "Accuracy · 71% leavers caught",
  },
};

function RevealCell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const meta = CARD_META[project.slug];
  return (
    <article className="group relative flex h-full flex-col rounded-[18px] border border-outline-variant bg-surface-container-lowest p-6 transition-colors duration-200 hover:border-outline-strong">
      <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 text-on-surface-variant transition-colors duration-200 group-hover:text-primary" />
      <p className="font-mono text-xs tracking-[0.14em] text-on-surface-variant">
        {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
      </p>
      {meta ? (
        <span className="mt-4 inline-flex w-fit rounded-full border border-primary-container bg-primary-light px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-hover">
          {meta.tag}
        </span>
      ) : null}
      <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-on-surface">
        {project.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
        {project.shortDescription}
      </p>

      {meta ? (
        <div className="mt-auto pt-6">
          <p className="font-display text-4xl font-semibold tracking-tight text-on-surface">
            {meta.big}
            <span className="text-primary">{meta.bigSuffix}</span>
          </p>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.04em] text-on-surface-variant">
            {meta.metric}
          </p>
        </div>
      ) : null}

      <p className="mt-5 border-t border-outline-variant pt-4 font-mono text-[11px] uppercase tracking-[0.06em] text-on-surface-variant">
        {project.tags.slice(0, 3).join(" · ")}
      </p>

      <div className="flex flex-wrap items-center gap-x-5">
        <Link
          href={`/projects/${project.slug}`}
          className="group/link inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-medium text-primary hover:text-accent-hover"
        >
          <LetterSwapForward label="Read the case study" />
          <ArrowUpRight className="arrow-nudge h-4 w-4 transition-transform duration-200" />
        </Link>
        {project.liveDemoUrl ? (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-medium text-primary hover:text-accent-hover"
          >
            Live demo
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : null}
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 py-2 text-sm text-on-surface-variant hover:text-primary"
          >
            <GithubIcon className="h-4 w-4" />
            Code
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <div>
      <p className="mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
        <span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />
        01 — Portfolio
      </p>
      <h2 className="mb-2 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-on-surface sm:text-5xl">
        Models that hold up on{" "}
        <span className="font-serif-accent font-normal">unseen</span> data.
      </h2>
      <p className="mb-10 text-sm text-on-surface-variant">
        Three projects — two completed, one in progress.
      </p>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {projects.map((project, i) => (
          <RevealCell key={project.slug} className="h-full">
            <ProjectCard project={project} index={i} />
          </RevealCell>
        ))}
      </div>
    </div>
  );
}
