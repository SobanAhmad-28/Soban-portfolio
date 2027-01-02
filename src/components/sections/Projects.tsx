"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import LetterSwapForward from "@/components/ui/letter-swap";
import { GithubIcon } from "@/components/ui/Icons";

// Internship work first: the SaiKet churn project leads as a featured
// card with its real metric bars and trust line (untouched test set,
// threshold, precision/F1/ROC-AUC). Then Credit Wise, then SmartCart.
// Every number is Soban's checked result; nothing is rounded up.
const ORDER = [
  "customer-churn-prediction",
  "nyc-airbnb-room-type-classification",
  "credit-wise-loan-approval",
  "smartcart-clustering-system",
];

const CHURN_BARS = [
  { label: "Accuracy", value: 77.64, dim: false },
  { label: "Churn recall — leavers caught", value: 71.39, dim: false },
  { label: "Precision", value: 56.21, dim: true },
  { label: "F1-score", value: 62.9, dim: true },
];

function RevealCell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <div className={className}>{children}</div>;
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

function CardLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6">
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
      <Link
        href={`/projects/${project.slug}`}
        className="group/link inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-medium text-primary hover:text-accent-hover"
      >
        <LetterSwapForward label="Read the case study" />
        <ArrowUpRight className="arrow-nudge h-4 w-4 transition-transform duration-200" />
      </Link>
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
  );
}

function FeaturedChurn({ project }: { project: Project }) {
  return (
    <article className="grid grid-cols-1 gap-8 rounded-[18px] border border-outline-strong bg-surface-container-lowest p-6 sm:p-8 md:grid-cols-[1.15fr_1fr] md:gap-12">
      <div>
        <span className="inline-flex rounded-full border border-primary-container bg-primary-light px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-hover">
          01 · SaiKet internship · Live demo
        </span>
        <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-on-surface sm:text-3xl">
          Customer Churn Prediction
        </h3>
        <p className="mt-2.5 max-w-[52ch] text-sm leading-relaxed text-on-surface-variant sm:text-[15px]">
          Telco dataset (7,043 rows). Tuned Logistic Regression shipped as a live
          Streamlit demo.
        </p>
        <p className="mt-5 border-t border-outline-variant pt-4 font-mono text-[11.5px] uppercase leading-[1.9] tracking-[0.05em] text-on-surface-variant">
          Held-out test set · threshold chosen on it ·
          Threshold <span className="font-medium text-on-surface">0.35</span> (chosen
          for recall)
          <br />
          Precision <span className="font-medium text-on-surface">56.21%</span> · F1{" "}
          <span className="font-medium text-on-surface">62.90%</span> · ROC-AUC{" "}
          <span className="font-medium text-on-surface">0.8449</span>
        </p>
        <div className="mt-2">
          <CardLinks project={project} />
        </div>
      </div>
      <div aria-label="Final model metrics">
        {CHURN_BARS.map((bar) => (
          <div key={bar.label} className="mb-5">
            <div className="mb-1.5 flex items-baseline justify-between gap-4 text-[13px] text-on-surface-variant">
              <span>{bar.label}</span>
              <span className="text-[15px] font-semibold text-on-surface">
                {bar.value.toFixed(2)}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-surface-container">
              <div
                className={`h-full rounded-full ${bar.dim ? "bg-outline" : "bg-primary"}`}
                style={{ width: `${bar.value}%` }}
              />
            </div>
          </div>
        ))}
        <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-on-surface-variant">
          Final model · Tuned Logistic Regression · @0.35
        </p>
        <div className="mt-4 rounded-xl border border-outline-variant bg-surface p-4 font-mono text-[12.5px] leading-[1.9] text-on-surface-variant">
          <span className="opacity-70"># final model, held-out test set</span>
          <br />
          threshold = <span className="font-semibold text-on-surface">0.35</span>{" "}
          <span className="opacity-70"># chosen for recall</span>
          <br />→ accuracy <span className="font-semibold text-on-surface">77.64%</span> ·
          recall <span className="font-semibold text-on-surface">71.39%</span>
        </div>
      </div>
    </article>
  );
}

const CARD_META: Record<
  string,
  { tag: string; big: string; bigSuffix: string; metric: string[] }
> = {
  "nyc-airbnb-room-type-classification": {
    tag: "Classification",
    big: "0.7625",
    bigSuffix: "",
    metric: [
      "Macro F1 · held-out test set",
      "Accuracy 86.35% · Dummy baseline F1 0.228",
    ],
  },
  "credit-wise-loan-approval": {
    tag: "Classification",
    big: "95.79",
    bigSuffix: "%",
    metric: [
      "Accuracy · 190 hold-out cases",
      "Precision 89.39% · Recall 98.33% · ROC-AUC 98.21%",
    ],
  },
  "smartcart-clustering-system": {
    tag: "Clustering",
    big: "0.3984",
    bigSuffix: "",
    metric: [
      "Silhouette Score · K = 4 segments",
      "2,236 customers modelled · K-Means",
    ],
  },
};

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
        {project.slug === "credit-wise-loan-approval"
          ? "Credit Wise Loan Approval"
          : project.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
        {project.slug === "credit-wise-loan-approval"
          ? "Tuned Random Forest classifier predicting loan approval."
          : project.slug === "nyc-airbnb-room-type-classification"
            ? "Optuna-tuned Random Forest predicting room type on 48,895 NYC listings."
            : "Customer segmentation with K-Means on 2,236 customers."}
      </p>
      {meta ? (
        <div className="mt-auto pt-6">
          <p className="font-display text-4xl font-semibold tracking-tight text-on-surface">
            {meta.big}
            <span className="text-primary">{meta.bigSuffix}</span>
          </p>
          {meta.metric.map((line) => (
            <p
              key={line}
              className="mt-1 font-mono text-[11.5px] uppercase leading-[1.7] tracking-[0.04em] text-on-surface-variant"
            >
              {line}
            </p>
          ))}
        </div>
      ) : null}
      <div className="mt-3">
        <CardLinks project={project} />
      </div>
    </article>
  );
}

export default function Projects() {
  const ordered = ORDER.map((slug) => projects.find((p) => p.slug === slug)).filter(
    (p): p is Project => Boolean(p)
  );
  const [featured, ...rest] = ordered;

  return (
    <div>
      <p className="mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
        <span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />
        01 — Portfolio
      </p>
      <h2 className="mb-2 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-on-surface sm:text-5xl">
        Projects from{" "}
        <span className="font-serif-accent font-normal">measured</span> results.
      </h2>
      <p className="mb-10 text-sm text-on-surface-variant">
        Four projects — all completed, with measured results. Internship work first.
      </p>

      {featured ? (
        <RevealCell>
          <FeaturedChurn project={featured} />
        </RevealCell>
      ) : null}

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        {rest.map((project, i) => (
          <RevealCell key={project.slug} className="h-full">
            <ProjectCard project={project} index={i + 1} />
          </RevealCell>
        ))}
      </div>
    </div>
  );
}
