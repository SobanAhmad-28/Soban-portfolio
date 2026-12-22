type Topic = { name: string; status: "Completed" | "Learning" | "Planned" | "Not Started" };
type Stage = { n: string; title: string; topics: Topic[]; project?: string };

const STAGES: Stage[] = [
  { n: "01", title: "Programming Foundations", topics: [
    { name: "Python", status: "Completed" }, { name: "SQL", status: "Completed" }] },
  { n: "02", title: "Data Analysis", topics: [
    { name: "NumPy", status: "Completed" }, { name: "Pandas", status: "Completed" },
    { name: "EDA", status: "Completed" }, { name: "Power BI", status: "Not Started" }] },
  { n: "03", title: "Classical Machine Learning", project: "Customer Churn Prediction · Credit Wise", topics: [
    { name: "Supervised Learning", status: "Completed" },
    { name: "Unsupervised Learning", status: "Completed" },
    { name: "Model Evaluation", status: "Completed" },
    { name: "Feature Engineering", status: "Learning" }] },
  { n: "04", title: "Deep Learning", topics: [
    { name: "PyTorch theory", status: "Learning" },
    { name: "ANN / CNN / RNN / LSTM theory", status: "Learning" },
    { name: "Implementation", status: "Planned" }] },
  { n: "05", title: "NLP", topics: [
    { name: "TF-IDF", status: "Learning" }, { name: "Word2Vec", status: "Learning" }] },
  { n: "06", title: "Generative AI and LLMs", topics: [
    { name: "LLM fundamentals", status: "Planned" }] },
  { n: "07", title: "AI Engineering", topics: [
    { name: "FastAPI", status: "Planned" },
    { name: "Streamlit deployment", status: "Completed" }] },
];

export default function LearningJourney() {
  return (
    <section className="mx-auto max-w-[1120px] px-4 py-14 sm:px-6 sm:py-16 lg:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
        ■ Learning Journey
      </p>
      <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
        Done, <em className="font-serif-accent font-normal">doing,</em> next.
      </h2>
      <div className="mt-8">
        {STAGES.map((stage) => (
          <details key={stage.n} className="group border-t border-outline-variant py-4">
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto_24px] items-center gap-4 [&::-webkit-details-marker]:hidden">
              <span className="font-medium">
                <span className="mr-3 font-mono text-sm text-primary">{stage.n}</span>
                {stage.title}
              </span>
              <span className="flex flex-wrap justify-end gap-1.5">
                {[...new Set(stage.topics.map((t) => t.status))].map((s) => (
                  <span key={s} className="rounded-full border border-outline px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-on-surface-variant">
                    {s}
                  </span>
                ))}
              </span>
              <span aria-hidden="true" className="text-primary transition-transform group-open:rotate-90">›</span>
            </summary>
            <ul className="mt-3 space-y-1.5 pl-10 text-sm text-on-surface-variant">
              {stage.topics.map((t) => (
                <li key={t.name} className="flex flex-wrap items-center gap-2">
                  {t.name}
                  <span className="rounded-full border border-outline-variant px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]">
                    {t.status}
                  </span>
                </li>
              ))}
              {stage.project ? <li className="pt-1">Related project: {stage.project}</li> : null}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
