import { personalInfo } from "@/data/personal";
import SectionWrapper from "@/components/layout/SectionWrapper";

const stats = [
  { value: "01", label: "Internship", sub: "ML Intern at Saiket" },
  { value: "03", label: "Projects Built", sub: "ML & SQL case studies" },
  { value: "08", label: "Skills in Practice", sub: "Python, ML & SQL stack" },
];

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="text-center mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-on-surface mb-2">About</h2>
        <p className="text-sm text-on-surface-variant">My Introduction</p>
        <div className="mx-auto mt-3 h-0.5 w-10 bg-primary rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-4">
          {personalInfo.avatarPath ? (
            <img
              src={personalInfo.avatarPath}
              alt={`${personalInfo.firstName} ${personalInfo.lastName}`}
              className="w-full max-w-xs mx-auto rounded-2xl object-cover object-top aspect-[3/4] border border-outline-variant/60 shadow-md"
            />
          ) : null}
        </div>

        <div className="md:col-span-8">
          <div className="space-y-4 text-on-surface-variant leading-relaxed text-sm sm:text-base mb-8">
            {personalInfo.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-4 sm:p-5"
              >
                <div className="text-2xl sm:text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-xs sm:text-sm font-semibold text-on-surface mt-1">{stat.label}</div>
                <div className="text-[11px] text-outline mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
