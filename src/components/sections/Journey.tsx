import { milestones } from "@/data/journey";
import SectionWrapper from "@/components/layout/SectionWrapper";

// Experience as clean rows: mono date left, work right, hairline
// dividers. Entries and wording stay exactly as in src/data/journey.ts.
export default function Journey() {
  const items = milestones.filter(
    (m) => m.type === "experience" || m.type === "project" || m.type === "achievement"
  );

  return (
    <SectionWrapper id="experience">
      <div className="max-w-3xl">
        <p className="mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          <span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />
          04 — Experience
        </p>
        <h2 className="mb-2 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-on-surface sm:text-5xl">
          From first dataset to a{" "}
          <span className="font-serif-accent font-normal">live</span> demo.
        </h2>
        <p className="mb-8 text-sm text-on-surface-variant">
          What I have done so far, in order.
        </p>

        <div>
          {items.map((milestone) => (
            <div
              key={`${milestone.date}-${milestone.title}`}
              className="grid grid-cols-1 gap-1 border-b border-outline-variant py-5 sm:grid-cols-[140px_1fr] sm:gap-6"
            >
              <p className="pt-1 font-mono text-xs uppercase tracking-[0.1em] text-on-surface-variant">
                {milestone.date}
              </p>
              <div>
                <h3 className="text-lg font-medium tracking-tight text-on-surface">
                  {milestone.title}
                </h3>
                <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-on-surface-variant">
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
