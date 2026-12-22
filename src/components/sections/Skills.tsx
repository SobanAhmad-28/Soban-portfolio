"use client";

import { useState } from "react";
import {
  Brain,
  Code,
  BarChart3,
  Library,
  TrendingUp,
  ChevronDown,
  Code2,
  Table2,
  Sigma,
  Database,
  NotebookPen,
  FlaskConical,
  LineChart,
  GitBranch,
  Zap,
  Sparkles,
  Cpu,
} from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { Marquee } from "@/components/ui/marquee";
import { GithubIcon } from "@/components/ui/Icons";

// One scrolling ribbon of the tools actually used in the projects —
// pause on hover. This replaces any static chip grid; the accordion below
// keeps the Hands-on / Learning detail.
const MARQUEE_TOOLS: {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { name: "Python", icon: Code2 },
  { name: "Scikit-learn", icon: Brain },
  { name: "Pandas", icon: Table2 },
  { name: "NumPy", icon: Sigma },
  { name: "SQL", icon: Database },
  { name: "MySQL", icon: Database },
  { name: "Jupyter Notebook", icon: NotebookPen },
  { name: "Google Colab", icon: FlaskConical },
  { name: "Matplotlib", icon: BarChart3 },
  { name: "Seaborn", icon: LineChart },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: GithubIcon },
  { name: "FastAPI", icon: Zap },
  { name: "OpenAI", icon: Sparkles },
  { name: "Gradient Boosting", icon: TrendingUp },
  { name: "Machine Learning", icon: Cpu },
];

type Level = "Hands-on" | "Learning" | "Planned" | "Not Started";

interface SkillItem {
  name: string;
  level: Level;
  /** User-supplied % — only the Misc group sets this. */
  percent?: number;
}

interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Brain;
  skills: SkillItem[];
}

// Groups built only from Soban's real skills in src/data/skills.ts.
// Percentages appear ONLY in Misc, using his own numbers (Git & GitHub
// 90, English Communication 85, Time Management 95). Every other group
// keeps Hands-on / Learning labels — self-rated % stays scoped here so
// it does not become the site-wide tell the Hallmark audit removed.
const groups: SkillGroup[] = [
  {
    id: "ai-data-science",
    title: "AI & Data Science",
    subtitle: "Hands-on & learning",
    icon: Brain,
    skills: [
      {
        name: "Supervised ML (Regression, Decision Tree, Random Forest, Gradient Boosting)",
        level: "Hands-on",
      },
      {
        name: "Unsupervised ML (K-Means, Hierarchical, DBSCAN, PCA, Anomaly Detection)",
        level: "Hands-on",
      },
      { name: "Scikit-learn", level: "Hands-on" },
      {
        name: "Deep Learning (Neural Networks, Perceptron, Multi-layered Networks)",
        level: "Learning",
      },
      { name: "PyTorch (implementation)", level: "Planned" },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    subtitle: "Used in projects",
    icon: Code,
    skills: [
      { name: "Python", level: "Hands-on" },
      { name: "SQL", level: "Hands-on" },
    ],
  },
  {
    id: "tools-libraries",
    title: "Tools and Libraries",
    subtitle: "Used in projects",
    icon: Library,
    skills: [
      { name: "MySQL", level: "Hands-on" },
      { name: "Jupyter Notebook", level: "Hands-on" },
      { name: "Google Colab", level: "Hands-on" },
      { name: "FastAPI & REST APIs", level: "Planned" },
      { name: "Numpy & Pandas", level: "Hands-on" },
      { name: "OpenAI", level: "Learning" },
    ],
  },
  {
    id: "misc",
    title: "Misc",
    subtitle: "Beyond the code",
    icon: TrendingUp,
    skills: [
      { name: "Git & GitHub", level: "Hands-on", percent: 90 },
      { name: "English Communication", level: "Learning", percent: 85 },
      { name: "Time Management", level: "Hands-on", percent: 95 },
    ],
  },
  {
    id: "data-libraries",
    title: "Data Analysis & Visualisation",
    subtitle: "Used in projects",
    icon: BarChart3,
    skills: [
      { name: "Pandas", level: "Hands-on" },
      { name: "NumPy", level: "Hands-on" },
      { name: "Matplotlib", level: "Hands-on" },
      { name: "Seaborn", level: "Hands-on" },
      { name: "Power BI", level: "Not Started" },
    ],
  },
];

function SkillBar({ name, level, percent }: SkillItem) {
  const showPercent = typeof percent === "number";
  return (
    <div className="border-b border-outline-variant/60 py-3.5 last:border-b-0">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[15px] font-medium text-on-surface">{name}</span>
        <span
          className={`shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] ${
            level === "Hands-on" ? "text-primary" : "text-on-surface-variant"
          }`}
        >
          {showPercent ? `${percent}%` : level === "Hands-on" ? "● Hands-on" : "○ Learning"}
        </span>
      </div>
      {showPercent ? (
        <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-surface-container">
          <div
            className="skill-bar-fill h-full rounded-full bg-primary"
            style={{ width: `${percent}%` }}
          />
        </div>
      ) : null}
    </div>
  );
}

export default function Skills() {
  const [openId, setOpenId] = useState<string | null>(groups[0].id);

  return (
    <SectionWrapper id="skills">
      <div className="max-w-4xl">
        <p className="mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          <span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />
          03 — Skills
        </p>
        <h2 className="mb-2 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-on-surface sm:text-5xl">
          What I can <span className="font-serif-accent font-normal">actually</span> do.
        </h2>
        <p className="text-sm text-on-surface-variant mb-8">
          Everything here I have used in a project or am learning now.
        </p>

        <div className="mb-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <Marquee pauseOnHover repeat={4} className="[--duration:52s] md:[--duration:36s]">
            {MARQUEE_TOOLS.map((tool) => (
              <span
                key={tool.name}
                className="flex items-center gap-2.5 px-6 py-3.5 border border-outline-variant/40 rounded-full text-lg text-on-surface-variant whitespace-nowrap"
              >
                <tool.icon className="h-6 w-6 text-primary" />
                {tool.name}
              </span>
            ))}
          </Marquee>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
        {groups.map((group, groupIndex) => {
          const isOpen = openId === group.id;
          const Icon = group.icon;
          return (
            <div key={group.id} className="border-b border-outline-variant">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : group.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-4 py-5 text-left group transition-transform duration-[160ms] active:scale-[0.99]"
              >
                <span className="font-mono text-xs text-on-surface-variant shrink-0">
                  {String(groupIndex + 1).padStart(2, "0")}
                </span>
                <Icon className="w-5 h-5 text-primary shrink-0" />
                <span className="flex-1 min-w-0">
                  <span className="block text-lg font-medium tracking-tight text-on-surface group-hover:text-primary transition-colors">
                    {group.title}
                  </span>
                  <span className="block text-xs text-on-surface-variant mt-0.5">{group.subtitle}</span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Height animates via grid rows (the accordion exception to
                  the transform-only rule); content stays mounted so
                  keyboard/screen-reader state never snaps. */}
              <div
                className={`grid transition-[grid-template-rows] duration-250 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden min-h-0">
                  <div className="pl-10 pr-1 pb-3">
                    {group.skills.map((skill) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        percent={skill.percent}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </SectionWrapper>
  );
}
