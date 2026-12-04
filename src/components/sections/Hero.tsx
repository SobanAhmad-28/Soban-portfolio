"use client";

import { ArrowDown, MapPin, GraduationCap, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { personalInfo } from "@/data/personal";

export default function Hero() {
  return (
    <section id="home" className="relative pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-primary mb-3 animate-fade-up">Hi, I&apos;m</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-on-surface leading-[1.1] mb-4 animate-fade-up" style={{ animationDelay: "100ms" }}>
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant font-medium mb-4 animate-fade-up" style={{ animationDelay: "200ms" }}>
              <span className="text-primary font-semibold">AI/ML</span> &amp; Data Science Student
            </p>
            <p className="text-base text-on-surface-variant max-w-xl mb-8 leading-relaxed animate-fade-up" style={{ animationDelay: "300ms" }}>
              Computer Science Engineering student at Bhabha University, Bhopal.
              I have completed <span className="text-primary font-semibold">decision tree</span>,{" "}
              <span className="text-primary font-semibold">random forest</span> and{" "}
              <span className="text-primary font-semibold">ensemble</span> methods, and I am
              now learning <span className="text-primary font-semibold">gradient boosting</span>.
              Currently a <span className="text-primary font-semibold">Machine Learning Intern at Saiket</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8 animate-fade-up" style={{ animationDelay: "400ms" }}>
              <a
                href="#contact"
                className="bg-primary text-surface-container-lowest hover:bg-accent-hover transition-all duration-200 px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-xs hover:shadow-md active:scale-[0.98]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </a>
              <a
                href="#projects"
                className="bg-surface-container-lowest border border-outline-variant hover:border-primary text-on-surface hover:text-primary px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              {personalInfo.githubUrl && (
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 text-outline hover:text-primary transition-colors rounded-lg border border-outline-variant hover:border-primary"
                  title="GitHub Profile"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
              )}
              {personalInfo.linkedinUrl && (
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 text-outline hover:text-primary transition-colors rounded-lg border border-outline-variant hover:border-primary"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-on-surface-variant animate-fade-up" style={{ animationDelay: "500ms" }}>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" />
                {personalInfo.location}
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-primary" />
                {personalInfo.degree} (Expected 2029)
              </span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm animate-fade-up" style={{ animationDelay: "300ms" }}>
            {personalInfo.avatarPath ? (
              <div className="rounded-t-full rounded-b-3xl overflow-hidden border border-outline-variant/60 shadow-lg">
                <img
                  src={personalInfo.avatarPath}
                  alt={`${personalInfo.firstName} ${personalInfo.lastName}`}
                  className="w-full h-[420px] object-cover object-top"
                />
              </div>
            ) : (
              <div className="rounded-t-full rounded-b-3xl bg-surface-container-low border border-outline-variant/60 h-[420px] flex items-center justify-center text-6xl font-bold text-primary">
                SA
              </div>
            )}
            <p className="text-center text-xs font-mono text-outline mt-4">
              Available for internships &amp; entry AI/DS roles
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
