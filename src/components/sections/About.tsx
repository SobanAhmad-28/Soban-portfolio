import Image from "next/image";
import { personalInfo } from "@/data/personal";
import SectionWrapper from "@/components/layout/SectionWrapper";
import BlurText from "@/components/ui/blur-text";

const stats = [
  { value: "01", label: "Internship", sub: "ML Intern at Saiket" },
  { value: "03", label: "Projects built", sub: "ML & SQL case studies" },
  { value: "08", label: "Skills in practice", sub: "Python, ML & SQL stack" },
];

const HIGHLIGHTS = [
  "Machine Learning",
  "gradient boosting",
  "decision tree",
  "random forest",
  "ensemble",
  "Saiket",
  "Python",
  "SQL",
];

function highlight(text: string) {
  const pattern = new RegExp(`(${HIGHLIGHTS.join("|")})`, "gi");
  return text.split(pattern).map((part, i) =>
    HIGHLIGHTS.some((h) => h.toLowerCase() === part.toLowerCase()) ? (
      <span key={i} className="text-primary font-semibold">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="max-w-[65ch]">
        <BlurText
          tag="h2"
          text="About"
          className="font-display text-3xl sm:text-4xl font-bold text-on-surface mb-6"
        />
        <div className="space-y-4 text-on-surface-variant leading-relaxed text-sm sm:text-base mb-10">
          {personalInfo.bio.map((paragraph, i) => (
            <p key={i}>{highlight(paragraph)}</p>
          ))}
        </div>

        <div className="rounded-3xl p-[3px] bg-[linear-gradient(160deg,#bfff00_0%,rgba(191,255,0,0.15)_45%,rgba(255,255,255,0.25)_100%)] shadow-[0_24px_60px_rgba(0,0,0,0.55)] mb-10">
          <div className="rounded-[21px] overflow-hidden">
            <Image
              src="/soban-office.jpg"
              alt="Soban Ahmad working at a desk in an office"
              width={1200}
              height={1600}
              sizes="(max-width: 768px) 100vw, 680px"
              className="w-full h-[320px] sm:h-[420px] object-cover object-[center_30%]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-4 border-t border-outline-variant/30 pt-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex sm:block items-baseline gap-3">
              <div className="font-display text-3xl sm:text-4xl font-bold text-primary shrink-0 w-12 sm:w-auto">
                {stat.value}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-on-surface mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-on-surface-variant mt-0.5">{stat.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
