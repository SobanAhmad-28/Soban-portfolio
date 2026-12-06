import { milestones } from "@/data/journey";
import SectionWrapper from "@/components/layout/SectionWrapper";

export default function Journey() {
  const items = milestones.filter(
    (m) => m.type === "experience" || m.type === "project" || m.type === "achievement"
  );

  return (
    <SectionWrapper id="experience">
      <div className="max-w-3xl">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-on-surface mb-2">
          Experience
        </h2>
        <p className="text-sm text-on-surface-variant mb-10">
          What I have done so far, in order.
        </p>

        <div className="border-t border-outline-variant/30">
          {items.map((milestone, index) => (
            <div
              key={index}
              className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-6 py-6 border-b border-outline-variant/30"
            >
              <p className="font-mono text-xs text-primary pt-1">
                {milestone.date}
              </p>
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-on-surface mb-1">
                  {milestone.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
