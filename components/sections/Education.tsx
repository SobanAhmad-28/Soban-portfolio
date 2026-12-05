import SectionWrapper from "@/components/layout/SectionWrapper";
import { GraduationCap, BookOpen, Award } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    title: "B.Tech, Computer Science Engineering",
    institution: "Bhabha University, Bhopal",
    period: "2025 – 2029",
    detail: "CGPA 8.3/10 (1st Year)",
  },
  {
    icon: BookOpen,
    title: "Prime AI/ML Batch",
    institution: "Apna College (online)",
    period: "Started Nov 2025 – Ongoing",
    detail: "Python, SQL, ML — decision tree, random forest, ensemble done; gradient boosting in progress.",
  },
  {
    icon: Award,
    title: "Class XII",
    institution: "MP Board, Bhopal",
    period: "2024",
    detail: "70%",
  },
];

export default function Education() {
  return (
    <SectionWrapper id="education">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-on-surface mb-2">Education</h2>
        <p className="text-sm text-on-surface-variant">My journey in academics</p>
        <div className="mx-auto mt-3 h-0.5 w-10 bg-primary rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {education.map((item, index) => (
          <div
            key={item.title}
            className={`bg-surface-container-lowest border border-outline-variant/60 hover:border-primary/40 rounded-2xl p-6 shadow-xs hover:shadow-md transition-[border-color,box-shadow]${index === 0 ? " md:col-span-2" : ""}`}
          >
            <item.icon className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-base font-semibold text-on-surface mb-1">{item.title}</h3>
            <p className="text-sm text-on-surface-variant">{item.institution}</p>
            <p className="text-xs font-mono text-primary mt-2">{item.period}</p>
            <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
