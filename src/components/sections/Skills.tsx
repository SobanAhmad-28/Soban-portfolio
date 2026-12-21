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
import BlurText from "@/components/ui/blur-text";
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

type Level = "Hands-on" | "Learning";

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
      { name: "PyTorch", level: "Learning" },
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
      { name: "FastAPI & REST APIs", level: "Learning" },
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
      { name: "Power BI", level: "Hands-on" },
    ],
  },
];

function SkillBar({ name, level, percent }: SkillItem) {
  const showPercent = typeof percent === "number";
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-on-surface">{name}</span>
        <span className="text-xs text-primary">
          {showPercent ? `${percent}%` : level}
        </span>
      </div>
      <div className="h-1.5 bg-surface-container rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full skill-bar-fill"
          style={{
            width: showPercent
              ? `${percent}%`
              : level === "Hands-on"
                ? "100%"
                : "60%",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [openId, setOpenId] = useState<string | null>(groups[0].id);

  return (
    <SectionWrapper id="skills">
      <div className="max-w-4xl">
                <p className="font-mono text-xs tracking-widest text-primary mb-3">03 — Skills</p>
<BlurText
          tag="h2"
          text="What I can actually do."
          className="font-display text-3xl sm:text-4xl font-bold text-on-surface mb-2"
        />
        <p className="text-sm text-on-surface-variant mb-8">
          Everything here I have used in a project or am learning now.
        </p>

        <div className="mb-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <Marquee pauseOnHover repeat={4} className="[--duration:52s] md:[--duration:36s]">
            {MARQUEE_TOOLS.map((tool) => (
              <span
                key={tool.name}
                className="flex items-center gap-2 px-4 py-2 border border-outline-variant/40 rounded-full text-sm text-on-surface-variant whitespace-nowrap"
              >
                <tool.icon className="h-4 w-4 text-primary" />
                {tool.name}
              </span>
            ))}
          </Marquee>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
        {groups.map((group) => {
          const isOpen = openId === group.id;
          const Icon = group.icon;
          return (
            <div key={group.id} className="mb-2">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : group.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-3 py-4 text-left group transition-transform duration-[160ms] active:scale-[0.99]"
              >
                <Icon className="w-6 h-6 text-primary shrink-0" />
                <span className="flex-1 min-w-0">
                  <span className="block text-base font-semibold text-on-surface group-hover:text-primary transition-colors">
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
                  <div className="pl-9 pr-1 pb-4">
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
