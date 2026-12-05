import { milestones } from "@/data/journey";
import SectionWrapper from "@/components/layout/SectionWrapper";
import { Calendar } from "lucide-react";

export default function Journey() {
  const items = milestones.filter(
    (m) => m.type === "experience" || m.type === "project" || m.type === "achievement"
  );

  return (
    <SectionWrapper id="experience">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-on-surface mb-2">Experience</h2>
        <p className="text-sm text-on-surface-variant">My professional journey</p>
        <div className="mx-auto mt-3 h-0.5 w-10 bg-primary rounded-full" />
      </div>

      <div className="relative border-l-2 border-primary/30 ml-4 md:ml-8 pl-8 md:pl-10 space-y-8 max-w-3xl mx-auto">
        {items.map((milestone, index) => (
          <div key={index} className="relative group">
            <div className="absolute -left-[41px] md:-left-[49px] top-1.5 w-5 h-5 bg-surface-container-lowest rounded-full border-2 border-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
              <div className="w-2 h-2 bg-primary rounded-full" />
            </div>
            <div className="bg-surface-container-lowest/90 border border-outline-variant/60 hover:border-primary/40 rounded-xl p-5 sm:p-6 shadow-xs hover:shadow-md transition-[border-color,box-shadow] duration-300">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-primary/10 border border-primary/20 rounded-full text-xs font-mono text-primary font-semibold">
                  <Calendar className="w-3 h-3" />
                  {milestone.date}
                </span>
                <span className="text-[11px] text-outline capitalize">{milestone.type}</span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">
                {milestone.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{milestone.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
