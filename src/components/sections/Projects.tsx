"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { projects, type Project } from "@/data/projects";
import NumberTicker from "@/components/ui/NumberTicker";
import { GithubIcon } from "@/components/ui/Icons";

// Display order: strongest result first, then the internship work in
// progress, then the SQL analysis. The data file keeps its own order.
const FEATURE_SLUG = "credit-wise-loan-approval";
const STRIP_SLUG = "customer-churn-prediction";
const COMPACT_SLUG = "olist-ecommerce-sql-analysis";

function CardImage({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const initials = project.title
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  if (project.thumbnailPath && !failed) {
    return (
      <img
        src={project.thumbnailPath}
        alt={project.title}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`w-full h-full bg-surface-container-low flex items-center justify-center ${className}`}
    >
      <span className="text-4xl font-display font-semibold text-primary/80">
        {initials}
      </span>
    </div>
  );
}

// One quiet reveal per row, once, no stagger. Reduced motion renders plain.
function RevealRow({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <>{children}</>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function CaseStudyLink({ slug }: { slug: string }) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="text-sm font-medium text-primary hover:text-accent-hover"
    >
      Read the case study
    </Link>
  );
}

function CodeLink({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm text-on-surface-variant hover:text-primary flex items-center gap-1.5"
    >
      <GithubIcon className="h-4 w-4" />
      Code
    </a>
  );
}

export default function Projects() {
  const feature = projects.find((p) => p.slug === FEATURE_SLUG);
  const strip = projects.find((p) => p.slug === STRIP_SLUG);
  const compact = projects.find((p) => p.slug === COMPACT_SLUG);

  const featureImageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: featureImageRef,
    offset: ["start end", "end start"],
  });
  const featureScale = useTransform(scrollYProgress, [0, 1], [1.07, 1]);

  return (
    <div id="projects">
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-on-surface mb-2">
        Selected work
      </h2>
      <p className="text-sm text-on-surface-variant mb-10">
        Three projects, with the numbers attached.
      </p>

      <div className="border-t border-outline-variant/30">
        {feature ? (
          <RevealRow>
            <article className="py-8 border-b border-outline-variant/30">
              <div
                ref={featureImageRef}
                className="overflow-hidden mb-6 border border-outline-variant/40"
              >
                {reduceMotion ? (
                  <div className="h-56 sm:h-72">
                    <CardImage project={feature} />
                  </div>
                ) : (
                  <motion.div style={{ scale: featureScale }} className="h-56 sm:h-72">
                    <CardImage project={feature} />
                  </motion.div>
                )}
              </div>

              <p className="font-mono text-xs text-primary mb-2">
                {feature.category} · {feature.completedDate}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-on-surface leading-tight mb-3">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed mb-5 max-w-[60ch]">
                {feature.shortDescription}
              </p>

              <p className="mb-5">
                <NumberTicker
                  value={95.79}
                  decimals={2}
                  suffix="%"
                  className="font-mono text-3xl font-medium text-primary"
                />
                <span className="font-mono text-xs text-on-surface-variant ml-3">
                  accuracy · 190 hold-out cases
                </span>
              </p>
              <p className="font-mono text-xs text-on-surface-variant mb-6">
                Precision 89.39% · Recall 98.33% · ROC-AUC 98.21%
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {feature.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 border border-outline-variant/50 text-on-surface-variant text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-5">
                <CaseStudyLink slug={feature.slug} />
                {feature.githubUrl ? <CodeLink url={feature.githubUrl} /> : null}
              </div>
            </article>
          </RevealRow>
        ) : null}

        {strip ? (
          <RevealRow>
            <article className="py-8 border-b border-outline-variant/30 group">
              <div className="grid grid-cols-1 sm:grid-cols-[168px_1fr] gap-5 items-start">
                <div className="h-32 sm:h-40 overflow-hidden border border-outline-variant/40 shrink-0">
                  <CardImage project={strip} />
                </div>
                <div>
                  <p className="font-mono text-xs text-primary mb-2">
                    {strip.category} · In progress — rebuilding the model by hand
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-on-surface leading-tight mb-2">
                    {strip.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-4 max-w-[60ch]">
                    {strip.shortDescription}
                  </p>
                  <p className="font-mono text-xs text-on-surface-variant mb-5">
                    Gradient Boosting 79.7% accuracy · ROC-AUC{" "}
                    <NumberTicker
                      value={0.845}
                      decimals={3}
                      className="text-primary"
                    />{" "}
                    · initial pipeline version
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {strip.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 border border-outline-variant/50 text-on-surface-variant text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-5">
                    <CaseStudyLink slug={strip.slug} />
                  </div>
                </div>
              </div>
            </article>
          </RevealRow>
        ) : null}

        {compact ? (
          <RevealRow>
            <article className="py-8 border-b border-outline-variant/30 group">
              <div className="flex items-start gap-5">
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs text-primary mb-2">
                    {compact.category} · {compact.completedDate}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-on-surface leading-tight mb-2">
                    {compact.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-4 max-w-[60ch]">
                    {compact.shortDescription}
                  </p>
                  <p className="font-mono text-xs text-on-surface-variant mb-5">
                    Peak month 987,765.37 · Nov 2017 — Health &amp; Beauty
                    1,233,131.72 — Reviews 4.09/5
                  </p>
                  <div className="flex items-center gap-5">
                    <CaseStudyLink slug={compact.slug} />
                    {compact.githubUrl ? <CodeLink url={compact.githubUrl} /> : null}
                  </div>
                </div>
                <div className="hidden sm:block w-24 h-24 lg:group-hover:w-56 lg:group-hover:h-40 overflow-hidden border border-outline-variant/40 shrink-0 transition-[width,height] duration-300">
                  <CardImage project={compact} />
                </div>
              </div>
            </article>
          </RevealRow>
        ) : null}
      </div>
    </div>
  );
}
