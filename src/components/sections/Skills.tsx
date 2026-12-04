import { skillsData } from "@/data/skills";
import SectionWrapper from "@/components/layout/SectionWrapper";

function SkillBar({ name, level }: { name: string; level: "Hands-on" | "Learning" }) {
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-on-surface">{name}</span>
        <span className="text-xs font-mono text-primary">{level}</span>
      </div>
      <div className="h-1.5 bg-surface-container rounded-full overflow-hidden">
        <div className={`h-full bg-primary rounded-full skill-bar-fill ${level === "Hands-on" ? "w-full" : "w-3/5"}`} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-on-surface mb-2">Skills</h2>
        <p className="text-sm text-on-surface-variant">My technical skills</p>
        <div className="mx-auto mt-3 h-0.5 w-10 bg-primary rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-on-surface mb-6">Practising</h3>
          {skillsData.practising.map((skill) => (
            <SkillBar key={skill.name} name={skill.name} level="Hands-on" />
          ))}
          <p className="text-xs text-outline mt-2">Used in real projects.</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-on-surface mb-6">Currently Learning</h3>
          {skillsData.learning.map((skill) => (
            <SkillBar key={skill.name} name={skill.name} level="Learning" />
          ))}
          <p className="text-xs text-outline mt-2">
            All of my experience has been acquired through hands-on project
            development and rigorous academic pursuits.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
