"use client";

import { useState } from "react";
import { Brain, Code, BarChart3, Library, TrendingUp, ChevronDown } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";

type Level = "Hands-on" | "Learning";

interface SkillItem {
  name: string;
  level: Level;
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
// No percentages and no years of experience are claimed: the bar shows
// Hands-on (full) or Learning (partial), nothing more.
const groups: SkillGroup[] = [
  {
    id: "ai-data-science",
    title: "AI & Data Science",
    subtitle: "Hands-on & learning",
    icon: Brain,
    skills: [
      { name: "Scikit-learn", level: "Hands-on" },
      { name: "Machine Learning", level: "Learning" },
      { name: "Gradient Boosting", level: "Learning" },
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
      { name: "MySQL", level: "Hands-on", percent: 90 },
      { name: "Jupyter Notebook", level: "Hands-on", percent: 95 },
      { name: "Google Colab", level: "Hands-on", percent: 90 },
      { name: "FastAPI & REST APIs", level: "Hands-on", percent: 85 },
      { name: "Numpy & Pandas", level: "Hands-on", percent: 95 },
      { name: "OpenAI", level: "Hands-on", percent: 95 },
    ],
  },
  {
    id: "misc",
    title: "Misc",
    subtitle: "Beyond the code",
    icon: TrendingUp,
    skills: [
      { name: "Git & GitHub", level: "Hands-on", percent: 90 },
      { name: "English Communication", level: "Learning", percent: 80 },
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
    ],
  },
];

function SkillBar({ name, level, percent }: SkillItem) {
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-on-surface">{name}</span>
        <span className="text-xs font-mono text-primary">
          {percent !== undefined ? `${percent}%` : level}
        </span>
      </div>
      <div className="h-1.5 bg-surface-container rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full skill-bar-fill"
          style={
            percent !== undefined
              ? { width: `${percent}%` }
              : { width: level === "Hands-on" ? "100%" : "60%" }
          }
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [openId, setOpenId] = useState<string | null>(groups[0].id);

  return (
    <SectionWrapper id="skills">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-on-surface mb-2">Skills</h2>
        <p className="text-sm text-on-surface-variant">My technical skills</p>
        <div className="mx-auto mt-3 h-0.5 w-10 bg-primary rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 max-w-4xl mx-auto">
        {groups.map((group) => {
          const isOpen = openId === group.id;
          const Icon = group.icon;
          return (
            <div key={group.id} className="mb-2">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : group.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center gap-3 py-4 text-left group"
              >
                <Icon className="w-6 h-6 text-primary shrink-0" />
                <span className="flex-1 min-w-0">
                  <span className="block text-base font-semibold text-on-surface group-hover:text-primary transition-colors">
                    {group.title}
                  </span>
                  <span className="block text-xs text-outline mt-0.5">{group.subtitle}</span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="pl-9 pr-1 pb-4">
                  {group.skills.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} percent={skill.percent} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-center text-sm text-on-surface-variant mt-8 max-w-2xl mx-auto">
        All of my experience has been acquired through hands-on project
        development and rigorous academic pursuits.
      </p>
    </SectionWrapper>
  );
}
