import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionWrapper from "@/components/layout/SectionWrapper";

// Experience, latest first: the SaiKet internship leads as a featured
// card with its real numbers, then a timeline of milestones. Dates are
// Month Year, every number is Soban's own checked result.
const rows = [
  {
    date: "Dec 2026",
    title: "Supervised + Unsupervised complete",
    detail:
      "Gradient boosting, K-Means, DBSCAN, PCA, anomaly detection. Deep Learning Part-1 done with PyTorch — still going.",
    tools: "Scikit-learn · PyTorch · Power BI",
    big: "2",
    bigSuffix: "/2",
    bigNote: "ML tracks done",
    href: "",
  },
  {
    date: "Nov 2026",
    title: "Built Credit Wise Loan Approval model",
    detail: "Tuned Random Forest classifier for loan approval decisions.",
    tools: "Random Forest · Pandas · Matplotlib",
    big: "95.79",
    bigSuffix: "%",
    bigNote: "Accuracy · 190 cases",
    href: "/projects/credit-wise-loan-approval",
  },
  {
    date: "Oct 2026",
    title: "Completed Tata iQ Forage programme",
    detail: "Data analytics job simulation.",
    tools: "Data Analytics · Forage",
    big: "Done",
    bigSuffix: ".",
    bigNote: "Job simulation",
    href: "",
  },
  {
    date: "Jun 2026",
    title: "Started Learning Python",
    detail: "First steps into data science and automation.",
    tools: "Python · SQL",
    big: "Day",
    bigSuffix: " 1",
    bigNote: "Where it started",
    href: "",
  },
];

export default function Journey() {
  return (
    <SectionWrapper id="experience">
      <div className="max-w-4xl">
        <p className="mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          <span className="inline-block h-2 w-2 bg-primary" aria-hidden="true" />
          04 — Experience
        </p>
        <h2 className="mb-2 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-on-surface sm:text-5xl">
          From first dataset to a{" "}
          <span className="font-serif-accent font-normal">live</span> demo.
        </h2>
        <p className="mb-8 text-sm text-on-surface-variant">
          Latest first — what I have done so far.
        </p>

        <div className="mb-10 flex w-fit max-w-full items-center gap-3.5 rounded-full border border-outline-variant px-5 py-3 text-sm text-on-surface-variant">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span>
            <span className="font-medium text-on-surface">Now</span> — Deep Learning
            implementation + SmartCart Clustering
          </span>
        </div>

        <div className="relative ml-2 pl-8 sm:pl-10">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[5px] top-3.5 w-px bg-[linear-gradient(var(--primary),var(--outline-variant)_30%)]"
          />

          <div className="relative pb-10">
            <span
              aria-hidden="true"
              className="absolute -left-8 top-3 h-[11px] w-[11px] rounded-full bg-primary shadow-[0_0_0_6px_rgba(255,77,61,0.16)] sm:-left-10"
            />
            <article className="grid grid-cols-1 gap-6 rounded-[18px] border border-outline-strong bg-surface-container-lowest p-6 sm:grid-cols-[1fr_auto] sm:p-7">
              <div>
                <span className="inline-flex rounded-full border border-primary-container bg-primary-light px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-hover">
                  Internship · Nov — Dec 2026 · Remote
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-on-surface sm:text-[28px]">
                  Machine Learning Intern — SaiKet
                </h3>
                <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-on-surface-variant sm:text-[15px]">
                  Customer Churn Prediction on the Telco dataset (7,043 rows). Tuned
                  Logistic Regression, shipped as a live Streamlit demo.
                </p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                  Python · Scikit-learn · Streamlit
                </p>
                <div className="mt-2 flex flex-wrap gap-x-6">
                  <a
                    href="https://soban-customer-churn-prediction.streamlit.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-medium text-primary hover:text-accent-hover"
                  >
                    Live demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/projects/customer-churn-prediction"
                    className="inline-flex min-h-11 items-center gap-1.5 py-2 text-sm font-medium text-primary hover:text-accent-hover"
                  >
                    Read the case study
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="flex gap-10 sm:block sm:text-right">
                <div>
                  <p className="font-display text-4xl font-semibold tracking-tight text-on-surface">
                    77.64<span className="text-primary">%</span>
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                    Accuracy
                  </p>
                </div>
                <div className="sm:mt-4">
                  <p className="font-display text-4xl font-semibold tracking-tight text-on-surface">
                    71<span className="text-primary">%</span>
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                    Leavers caught
                  </p>
                </div>
              </div>
            </article>
          </div>

          {rows.map((row, i) => (
            <div
              key={row.title}
              className={`relative ${i === rows.length - 1 ? "pb-2" : "pb-10"}`}
            >
              <span
                aria-hidden="true"
                className="absolute -left-8 top-2.5 h-[11px] w-[11px] rounded-full border-2 border-outline bg-surface sm:-left-10"
              />
              <div className="grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-1 sm:grid-cols-[130px_1fr_auto]">
                <p className="order-3 col-span-2 pt-1 font-mono text-xs uppercase tracking-[0.1em] text-on-surface-variant sm:order-none sm:col-span-1">
                  {row.date}
                </p>
                <div>
                  <h3 className="text-lg font-medium tracking-tight text-on-surface sm:text-xl">
                    {row.href ? (
                      <Link href={row.href} className="group hover:text-primary">
                        {row.title}
                        <ArrowUpRight className="ml-1.5 inline h-4 w-4 text-primary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    ) : (
                      row.title
                    )}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">
                    {row.detail}
                  </p>
                  <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-on-surface-variant">
                    {row.tools}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-semibold tracking-tight text-on-surface">
                    {row.big}
                    <span className="text-primary">{row.bigSuffix}</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-on-surface-variant">
                    {row.bigNote}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
