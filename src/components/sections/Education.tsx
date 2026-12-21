import SectionWrapper from "@/components/layout/SectionWrapper";

const education = [
  {
    title: "B.Tech, Computer Science Engineering",
    institution: "Bhabha University, Bhopal",
    period: "2025 – 2029",
    detail: "",
    big: "8.3",
    bigSuffix: "/10",
    bigNote: "CGPA (1st Year)",
  },
  {
    title: "Prime AI/ML Batch",
    institution: "Apna College (online)",
    period: "Started Nov 2025 – Ongoing",
    detail:
      "Python, SQL, ML — supervised and unsupervised done; deep learning Part-1 (neural networks, perceptron, PyTorch) done, in progress.",
    big: "ML",
    bigSuffix: ".",
    bigNote: "",
  },
  {
    title: "Class XII",
    institution: "MP Board, Bhopal",
    period: "2024",
    detail: "",
    big: "70",
    bigSuffix: "%",
    bigNote: "",
  },
];

export default function Education() {
  return (
    <SectionWrapper id="education">
      <div className="max-w-4xl">
        <p className="mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          <span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />
          05 — Education
        </p>
        <h2 className="mb-10 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-on-surface sm:text-5xl">
          College degree,{" "}
          <span className="font-serif-accent font-normal">batch-built</span> skills.
        </h2>

        <div className="border-t border-outline-variant">
          {education.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-1 border-b border-outline-variant py-6 sm:grid-cols-[190px_1fr_auto]"
            >
              <p className="order-3 col-span-2 pt-1 font-mono text-xs uppercase tracking-[0.1em] text-on-surface-variant sm:order-none sm:col-span-1">
                {item.period}
              </p>
              <div>
                <h3 className="text-lg font-medium tracking-tight text-on-surface sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-on-surface-variant">{item.institution}</p>
                {item.detail ? (
                  <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">
                    {item.detail}
                  </p>
                ) : null}
              </div>
              <div className="text-right">
                <p className="font-display text-3xl font-semibold tracking-tight text-on-surface">
                  {item.big}
                  <span className="text-primary">{item.bigSuffix}</span>
                </p>
                {item.bigNote ? (
                  <p className="mt-0.5 text-xs text-on-surface-variant">{item.bigNote}</p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
