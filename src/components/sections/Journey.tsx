import { milestones } from "@/data/journey";
import SectionWrapper from "@/components/layout/SectionWrapper";
import BlurText from "@/components/ui/blur-text";
import { Timeline } from "@/components/ui/timeline";

// Journey as a scroll-beam timeline: the lime beam grows as you scroll
// down the entries. Entries stay short — date in mono, one line each.
export default function Journey() {
  const items = milestones.filter(
    (m) => m.type === "experience" || m.type === "project" || m.type === "achievement"
  );

  return (
    <SectionWrapper id="experience">
      <div className="max-w-3xl">
                <p className="font-mono text-xs tracking-widest text-primary mb-3">04 — Experience</p>
<BlurText
          tag="h2"
          text="From first dataset to a live demo."
          className="font-display text-3xl sm:text-4xl font-bold text-on-surface mb-2"
        />
        <p className="text-sm text-on-surface-variant mb-4">
          What I have done so far, in order.
        </p>

        <Timeline
          data={items.map((milestone) => ({
            title: milestone.date,
            content: (
              <div className="pb-2">
                <h3 className="text-base sm:text-lg font-semibold text-on-surface mb-1">
                  {milestone.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed max-w-[60ch]">
                  {milestone.description}
                </p>
              </div>
            ),
          }))}
        />
      </div>
    </SectionWrapper>
  );
}
