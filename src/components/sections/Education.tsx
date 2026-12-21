import SectionWrapper from "@/components/layout/SectionWrapper";
import BlurText from "@/components/ui/blur-text";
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
    detail: "Python, SQL, ML — supervised and unsupervised done; deep learning Part-1 (neural networks, perceptron, PyTorch) done, in progress.",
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
      <div className="max-w-4xl">
                <p className="font-mono text-xs tracking-widest text-primary mb-3">05 — Education</p>
<BlurText
          tag="h2"
          text="College degree, batch-built skills."
          className="font-display text-3xl sm:text-4xl font-bold text-on-surface mb-10"
        />

        <div className="border-t border-outline-variant/30">
          {education.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-1 sm:grid-cols-[48px_1fr_auto] gap-3 sm:gap-6 py-6 border-b border-outline-variant/30 items-start"
            >
              <item.icon className="w-6 h-6 text-primary mt-1" />
              <div>
                <h3 className="text-base font-semibold text-on-surface mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-on-surface-variant">{item.institution}</p>
                <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
              <p className="font-mono text-xs text-primary sm:text-right sm:pt-1">
                {item.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
