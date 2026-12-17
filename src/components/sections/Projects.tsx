"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import NumberTicker from "@/components/ui/NumberTicker";
import BlurText from "@/components/ui/blur-text";
import { BentoGrid } from "@/components/ui/bento-grid";
import { MagicCard } from "@/components/ui/magic-card";
import LetterSwapForward from "@/components/ui/letter-swap";
import { GithubIcon } from "@/components/ui/Icons";

// Display order: strongest result first, then the internship project,
// then the SQL analysis. The data file keeps its own order.
// The showcase is a bento: the loan-approval feature spans two columns,
// churn and Olist take one each. Each cell is a Magic Card — a lime
// spotlight follows the cursor across it.
const FEATURE_SLUG = "credit-wise-loan-approval";
const STRIP_SLUG = "customer-churn-prediction";
const COMPACT_SLUG = "olist-ecommerce-sql-analysis";

function CardImage({
  project,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  project: Project;
  className?: string;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);
  const initials = project.title
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  if (project.thumbnailPath && !failed) {
    return (
      <Image
        src={project.thumbnailPath}
        alt={project.title}
        width={1280}
        height={853}
        loading="lazy"
        sizes={sizes}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`w-full h-full bg-surface-container-low flex items-center justify-center ${className}`}
    >
      <span className="text-4xl font-display font-bold text-primary/80">
        {initials}
      </span>
    </div>
  );
}

// One quiet reveal per cell, once, no stagger. Reduced motion renders plain.
// The grid item is this wrapper, so column spans live here, not on the card.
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

function CaseStudyLink({ slug }: { slug: string }) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group/link inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-medium text-primary hover:text-accent-hover"
    >
      <LetterSwapForward label="Read the case study" />
      <ArrowUpRight className="arrow-nudge h-4 w-4 transition-transform duration-200" />
    </Link>
  );
}

function CodeLink({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="min-h-11 inline-flex items-center py-2 text-sm text-on-surface-variant hover:text-primary flex items-center gap-1.5"
    >
      <GithubIcon className="h-4 w-4" />
      Code
    </a>
  );
}

function DemoLink({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="min-h-11 inline-flex items-center py-2 text-sm font-medium text-primary hover:text-accent-hover gap-1.5"
    >
      Live demo
      <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

function TagRow({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {tags.map((tag) => (
        <span
          key={tag}
          className="px-2 py-0.5 border border-outline-variant/50 text-on-surface-variant text-xs"
        >
          {tag}
        </span>
      ))}
    </div>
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
    // The section id lives on the SectionWrapper in page.tsx now.
    <div>
      <BlurText
        tag="h2"
        text="Selected work"
        className="font-display text-3xl sm:text-4xl font-bold text-on-surface mb-2"
      />
      <p className="text-sm text-on-surface-variant mb-10">
        Three projects, with the numbers attached.
      </p>

      <BentoGrid className="md:grid-cols-2 md:auto-rows-auto">
        {feature ? (
          <RevealCell className="md:col-span-2">
            <MagicCard
              className="rounded-xl h-full"
              gradientColor="rgba(191, 255, 0, 0.10)"
              gradientFrom="#bfff00"
              gradientTo="#d9ff66"
              gradientSize={220}
            >
              <article className="p-5 sm:p-6">
                <div
                  ref={featureImageRef}
                  className="overflow-hidden mb-6 rounded-lg border border-outline-variant/40"
                >
                  {reduceMotion ? (
                    <div className="h-56 sm:h-72">
                      <CardImage project={feature} />
                    </div>
                  ) : (
                    <motion.div
                      style={{ scale: featureScale }}
                      className="h-56 sm:h-72"
                    >
                      <CardImage
                        project={feature}
                        sizes="(max-width: 768px) 100vw, 1072px"
                      />
                    </motion.div>
                  )}
                </div>

                <p className="font-mono text-xs text-primary mb-2">
                  {feature.category} · {feature.completedDate}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-on-surface leading-tight mb-3">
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
                  <span className="font-mono text-xs text-on-surface-variant ml-3 whitespace-nowrap">
                    accuracy · 190 hold-out cases
                  </span>
                </p>
                <p className="font-mono text-xs text-on-surface-variant mb-6">
                  <span className="whitespace-nowrap">Precision 89.39%</span>
                  {" · "}
                  <span className="whitespace-nowrap">Recall 98.33%</span>
                  {" · "}
                  <span className="whitespace-nowrap">ROC-AUC 98.21%</span>
                </p>

                <TagRow tags={feature.tags} />

                <div className="flex items-center gap-5">
                  <CaseStudyLink slug={feature.slug} />
                  {feature.githubUrl ? (
                    <CodeLink url={feature.githubUrl} />
                  ) : null}
                </div>
              </article>
            </MagicCard>
          </RevealCell>
        ) : null}

        {strip ? (
          <RevealCell>
            <MagicCard
              className="rounded-xl h-full"
              gradientColor="rgba(191, 255, 0, 0.10)"
              gradientFrom="#bfff00"
              gradientTo="#d9ff66"
              gradientSize={220}
            >
              <article className="group p-5 sm:p-6">
                <div className="h-40 overflow-hidden rounded-lg border border-outline-variant/40 mb-5">
                  <CardImage
                    project={strip}
                    className="img-zoom transition-transform duration-500"
                  />
                </div>
                <p className="font-mono text-xs text-primary mb-2">
                  {strip.category} · {strip.completedDate}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-on-surface leading-tight mb-2">
                  {strip.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                  {strip.shortDescription}
                </p>
                <p className="font-mono text-xs text-on-surface-variant mb-5">
                  <span className="whitespace-nowrap">
                    Logistic Regression 77.64% accuracy
                  </span>
                  {" · "}
                  <span className="whitespace-nowrap">
                    churn recall 71.39%
                  </span>
                  {" · "}
                  <span className="whitespace-nowrap">
                    ROC-AUC{" "}
                    <NumberTicker
                      value={0.8449}
                      decimals={4}
                      className="text-primary"
                    />
                  </span>
                  {" · "}
                  <span className="whitespace-nowrap">threshold 0.35</span>
                </p>
                <TagRow tags={strip.tags.slice(0, 4)} />
                <div className="flex flex-wrap items-center gap-x-5">
                  <CaseStudyLink slug={strip.slug} />
                  {strip.liveDemoUrl ? (
                    <DemoLink url={strip.liveDemoUrl} />
                  ) : null}
                  {strip.githubUrl ? (
                    <CodeLink url={strip.githubUrl} />
                  ) : null}
                </div>
              </article>
            </MagicCard>
          </RevealCell>
        ) : null}

        {compact ? (
          <RevealCell>
            <MagicCard
              className="rounded-xl h-full"
              gradientColor="rgba(191, 255, 0, 0.10)"
              gradientFrom="#bfff00"
              gradientTo="#d9ff66"
              gradientSize={220}
            >
              <article className="group p-5 sm:p-6">
                <div className="h-40 overflow-hidden rounded-lg border border-outline-variant/40 mb-5">
                  <CardImage
                    project={compact}
                    className="img-zoom transition-transform duration-500"
                  />
                </div>
                <p className="font-mono text-xs text-primary mb-2">
                  {compact.category} · {compact.completedDate}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-on-surface leading-tight mb-2">
                  {compact.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                  {compact.shortDescription}
                </p>
                <p className="font-mono text-xs text-on-surface-variant mb-5">
                  <span className="whitespace-nowrap">
                    Peak month{" "}
                    <NumberTicker
                      value={987765.37}
                      decimals={2}
                      grouped
                      className="text-primary"
                    />
                  </span>
                  {" · Nov 2017 — Health & Beauty 1,233,131.72 — "}
                  <span className="whitespace-nowrap">Reviews 4.09/5</span>
                </p>
                <div className="flex items-center gap-5">
                  <CaseStudyLink slug={compact.slug} />
                  {compact.githubUrl ? (
                    <CodeLink url={compact.githubUrl} />
                  ) : null}
                </div>
              </article>
            </MagicCard>
          </RevealCell>
        ) : null}
      </BentoGrid>
    </div>
  );
}
