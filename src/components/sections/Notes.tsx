import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";

// Short dated notes from real work. Each links to the project or section
// it came from; nothing here is filler.
const NOTES = [
  {
    date: "Dec 2026",
    title: "Why I lowered the churn threshold to 0.35",
    body: "Accuracy looked better at 0.50. Recall did not. Missing a leaver costs more than a false alarm, so the threshold moved — and precision paid for it, openly.",
    href: "/projects/customer-churn-prediction",
  },
  {
    date: "Dec 2026",
    title: "Clustering without labels: SmartCart, honestly",
    body: "No accuracy to report when there is no answer key. Elbow and silhouette will decide the segment count, and the page will say so until the numbers exist.",
    href: "/projects/smartcart-clustering-system",
  },
  {
    date: "Dec 2026",
    title: "Deep learning theory done, implementation next",
    body: "ANN, CNN, NLP, RNN, LSTM — studied. Hands-on PyTorch implementation is the next step, and the portfolio says Learning until it is done.",
    href: "/#skills",
  },
];

export default function Notes() {
  return (
    <SectionWrapper id="notes">
      <p className="mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
        <span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />
        06 — Notes
      </p>
      <h2 className="mb-2 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-on-surface sm:text-5xl">
        Notes from <span className="font-serif-accent font-normal">building</span>.
      </h2>
      <p className="mb-8 text-sm text-on-surface-variant">
        Short, dated, from real work — no filler.
      </p>
      <div>
        {NOTES.map((note) => (
          <Link
            key={note.title}
            href={note.href}
            className="group grid grid-cols-1 gap-2 border-b border-outline-variant py-6 first:border-t sm:grid-cols-[130px_1fr_auto] sm:gap-7"
          >
            <span className="pt-1 font-mono text-xs uppercase tracking-[0.1em] text-on-surface-variant">
              {note.date}
            </span>
            <span>
              <span className="block text-xl font-medium tracking-tight text-on-surface transition-colors group-hover:text-primary sm:text-[22px]">
                {note.title}
              </span>
              <span className="mt-1.5 block max-w-[66ch] text-sm leading-relaxed text-on-surface-variant">
                {note.body}
              </span>
            </span>
            <ArrowUpRight className="hidden h-5 w-5 text-primary sm:block" />
          </Link>
        ))}
      </div>
    </SectionWrapper>
  );
}
