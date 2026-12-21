import Image from "next/image";
import { personalInfo } from "@/data/personal";
import SectionWrapper from "@/components/layout/SectionWrapper";
import GlowFrame from "@/components/ui/glow-frame";

const stats = [
  { value: "01", label: "Internship", sub: "ML Intern at SaiKet" },
  { value: "03", label: "Projects", sub: "2 completed · 1 in progress" },
  { value: "08", label: "Skills in practice", sub: "Python, ML & SQL stack" },
];

const HIGHLIGHTS = [
  "Machine Learning",
  "gradient boosting",
  "decision tree",
  "random forest",
  "ensemble",
  "SaiKet",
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
        <p className="mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          <span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />
          02 — About
        </p>
        <h2 className="mb-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-on-surface sm:text-5xl">
          Learning by <span className="font-serif-accent font-normal">building</span>, in public.
        </h2>
        <div className="space-y-4 text-on-surface-variant leading-relaxed text-sm sm:text-base mb-10">
          {personalInfo.bio.map((paragraph, i) => (
            <p key={i}>{highlight(paragraph)}</p>
          ))}
        </div>

        <GlowFrame className="mb-10">
          <Image
            src="/soban-office.jpg"
            alt="Soban Ahmad working at a desk in an office"
            width={1200}
            height={1600}
            sizes="(max-width: 768px) 100vw, 680px"
            className="w-full h-[320px] sm:h-[420px] object-cover object-[center_30%]"
          />
        </GlowFrame>

        <div className="grid grid-cols-3 border-y border-outline-variant">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-4 py-6 sm:px-6 ${i > 0 ? "border-l border-outline-variant" : ""}`}
            >
              <div className="font-display text-4xl font-semibold tracking-tight text-on-surface sm:text-5xl">
                {stat.value}
                <span className="text-primary">.</span>
              </div>
              <div className="mt-2 text-sm font-medium text-on-surface">{stat.label}</div>
              <div className="mt-0.5 text-xs text-on-surface-variant">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
