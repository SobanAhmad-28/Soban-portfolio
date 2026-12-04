"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

function CardImage({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  const initials = project.title
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  if (project.thumbnailPath && !failed) {
    return (
      <div className="h-36 overflow-hidden">
        <img
          src={project.thumbnailPath}
          alt={project.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }
  return (
    <div className="h-36 bg-gradient-to-br from-primary/30 via-surface-container to-surface-container-low flex items-center justify-center overflow-hidden">
      <span className="text-4xl font-bold text-primary/80 transition-transform duration-500 group-hover:scale-110">
        {initials}
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-on-surface mb-2">Portfolio</h2>
        <p className="text-sm text-on-surface-variant">My Projects</p>
        <div className="mx-auto mt-3 h-0.5 w-10 bg-primary rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="bg-surface-container-lowest border border-outline-variant/60 hover:border-primary/50 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 group hover:-translate-y-1 flex flex-col"
          >
            <CardImage project={project} />

            <div className="p-5 sm:p-6 flex flex-col flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-mono text-outline uppercase tracking-wider">
                  {project.completedDate} // {project.category ?? "DATA & ML"}
                </span>
                {project.status === "in-progress" && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-amber-950 text-amber-300 border border-amber-800 rounded-full text-[11px] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    In Progress
                  </span>
                )}
              </div>

              <h3 className="text-lg font-semibold text-on-surface group-hover:text-primary transition-colors mb-2 leading-snug">
                {project.title}
              </h3>

              <p className="text-sm text-on-surface-variant leading-relaxed mb-4 flex-1">
                {project.shortDescription}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-surface-container-low border border-outline-variant/50 text-on-surface rounded text-xs font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/30">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-sm font-medium text-primary hover:text-accent-hover flex items-center gap-1.5"
                >
                  View Case Study
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-on-surface-variant hover:text-primary flex items-center gap-1.5"
                    title="View on GitHub"
                  >
                    <GithubIcon className="h-4 w-4" />
                    Code
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
