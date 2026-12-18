import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { projects, type Project } from "@/data/projects";
import { ArrowLeft, ExternalLink, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import LetterSwapForward from "@/components/ui/letter-swap";
import NumberTicker from "@/components/ui/NumberTicker";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Project Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: "article",
      images: project.thumbnailPath
        ? [
            {
              url: project.thumbnailPath,
              width: 1920,
              height: 1280,
              alt: project.title,
            },
          ]
        : [
            {
              url: "/opengraph-image.png",
              width: 1200,
              height: 630,
              alt: project.title,
            },
          ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDescription,
      images: [project.thumbnailPath ?? "/opengraph-image.png"],
    },
  };
}

function CaseHeading({ title }: { title: string }) {
  return (
    <h2 className="font-display text-2xl font-bold text-on-surface mb-4">
      {title}
    </h2>
  );
}

// Splits a finding like "95.79%" into a number plus the
// text around it, so the number can tick up when scrolled into view.
function parseMetric(value: string) {
  const match = value.match(/^~?\s*([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const num = Number(match[1].replace(/,/g, ""));
  if (Number.isNaN(num)) return null;
  const decimals = match[1].includes(".")
    ? match[1].split(".")[1].length
    : 0;
  return { num, decimals, suffix: match[2], grouped: match[1].includes(",") };
}

function MetricValue({ value }: { value: string }) {
  const parsed = parseMetric(value);
  if (!parsed) {
    return <span className="font-mono text-2xl font-medium text-on-surface">{value}</span>;
  }
  return (
    <NumberTicker
      value={parsed.num}
      decimals={parsed.decimals}
      suffix={parsed.suffix}
      grouped={parsed.grouped}
      className="font-mono text-2xl font-medium text-on-surface"
    />
  );
}

// Model-card facts, written from the project data — no invented numbers.
function modelCard(project: Project) {
  if (project.slug === "credit-wise-loan-approval") {
    return [
      { label: "Dataset", value: "Loan application records" },
      { label: "Model", value: "Tuned Random Forest (RandomizedSearchCV)" },
      { label: "Headline result", value: "95.79% accuracy on 190 hold-out cases" },
      { label: "Status", value: "Completed" },
    ];
  }
  if (project.slug === "customer-churn-prediction") {
    return [
      { label: "Dataset", value: "Telco customers, 7,043 rows" },
      { label: "Model", value: "Tuned Logistic Regression (final)" },
      { label: "Headline result", value: "77.64% accuracy, 71.39% churn recall at threshold 0.35" },
      { label: "Status", value: "Final model ready — live Streamlit demo" },
    ];
  }
  return [
    { label: "Dataset", value: "Customer income, spending and purchase behaviour" },
    { label: "Model", value: "K-Means clustering — choosing K with Elbow Method and Silhouette Score" },
    { label: "Headline result", value: "None yet — currently building" },
    { label: "Status", value: "In progress" },
  ];
}

function TradeOffs({ project }: { project: Project }) {
  if (project.slug === "credit-wise-loan-approval") {
    return (
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          The tuned model catches nearly every approval that should happen —
          recall 98.33% — at the cost of some false positives, with precision
          at 89.39%. For a loan decision that trade-off leans the safe way,
          but it is a trade-off, not a free win.
        </p>
        <p>
          Debt-to-income ratio was the most influential feature, followed by
          credit score. The fairness check was an initial one and showed
          relatively similar performance across male and female groups.
        </p>
      </div>
    );
  }
  if (project.slug === "customer-churn-prediction") {
    return (
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          Four models were compared with cross-validation and tuned with
          GridSearchCV. The tuned Logistic Regression was picked as the final
          model for its accuracy, precision and clean interpretability, even
          though Gradient Boosting had a marginally higher ROC-AUC.
        </p>
        <p>
          The operating threshold is 0.35 instead of the default 0.50,
          because missing a customer who is about to churn costs more than a
          false alarm. That lifts churn recall to 71.39% at the price of
          lower precision — a deliberate trade-off, reported as it is.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
      <p>
        The main decision in this project is choosing K: too few clusters
        merge different customers together, too many split them into groups
        too small to act on. That is why K is being chosen with the Elbow
        Method and checked with Silhouette Score instead of being picked by
        eye.
      </p>
      <p>
        This project is in progress, so there are no measured results yet —
        no clusters, segments or scores are claimed here until the model is
        built and evaluated.
      </p>
    </div>
  );
}

function DataSection({ project }: { project: Project }) {
  if (project.slug === "credit-wise-loan-approval") {
    return (
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          Loan application records: applicant income, credit score, loan
          amount and debt-to-income ratio. The model was evaluated on 190
          hold-out cases.
        </p>
      </div>
    );
  }
  if (project.slug === "customer-churn-prediction") {
    return (
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          The Telco customer dataset — 7,043 rows, 26.54% churn — split
          80/20 stratified, with preprocessing inside a leak-free
          ColumnTransformer pipeline and final scores measured once on the
          untouched test set.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
      <p>
        Customer data grouped by income, spending and purchase behaviour.
        The dataset details and final segment definitions will be documented
        here once the project is built.
      </p>
    </div>
  );
}

function LimitationsSection({ project }: { project: Project }) {
  if (project.slug === "credit-wise-loan-approval") {
    return (
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          The headline numbers come from a single 190-case hold-out — a
          small sample, so the percentages carry real uncertainty.
        </p>
        <p>
          Recall 98.33% against precision 89.39% means the model flags some
          applications that would have been rejected; false positives are
          the price of catching nearly every approval.
        </p>
        <p>
          The fairness check was initial only, covering male and female
          groups.
        </p>
      </div>
    );
  }
  if (project.slug === "customer-churn-prediction") {
    return (
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          The dataset is observational, so the churn drivers are
          associations, not proof of causation, and performance may vary on
          new customers or other providers.
        </p>
        <p>
          At the 0.35 threshold, precision is 56.21% — catching more
          churners means more false alarms. Retention campaign costs and
          customer lifetime value were not in the dataset, so the threshold
          is a modelling choice, not a measured business optimum.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
      <p>
        In progress: no clusters, metrics or segments have been produced
        yet, so nothing on this page is a measured result.
      </p>
      <p>
        K-Means groups customers by distance, so feature scaling and the
        choice of K will shape the segments. Both need checking before any
        segment is treated as real.
      </p>
    </div>
  );
}

function NextStepsSection({ project }: { project: Project }) {
  if (project.slug === "credit-wise-loan-approval") {
    return (
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          Compare the tuned Random Forest against gradient boosting — the
          method I am learning now.
        </p>
        <p>
          Run a fuller fairness check across more groups, and test the
          model on a larger hold-out before trusting the percentages
          further.
        </p>
      </div>
    );
  }
  if (project.slug === "customer-churn-prediction") {
    return (
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          Try the live Streamlit demo, or read the full notebook and report
          in the GitHub repository.
        </p>
        <p>
          A natural extension is testing the threshold against real
          retention costs, so the recall–precision trade-off can be priced
          instead of assumed.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
      <p>
        Finish building the clustering pipeline: choose K with the Elbow
        Method and Silhouette Score, then interpret the customer segments.
      </p>
      <p>
        Publish the code and the measured results here once the project is
        complete.
      </p>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const card = modelCard(project);

  const outline: { href: string; label: string }[] = [
    { href: "#context", label: "Context" },
    { href: "#problem", label: "Problem" },
    { href: "#approach", label: "Approach" },
    { href: "#data", label: "Data" },
  ];
  outline.push(
    { href: "#trade-offs", label: "Trade-offs" },
    {
      href: "#results",
      label: project.keyFindings?.length ? "Measured result" : "Results",
    },
    { href: "#limitations", label: "Limitations" },
    { href: "#next-steps", label: "Next steps" },
    {
      href: "#learnings",
      label:
        project.status === "in-progress"
          ? "What I am building"
          : "What I learned",
    }
  );
  if (project.githubUrl) {
    outline.push({ href: "#repository", label: "Repository" });
  }

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8 flex items-center justify-between border-b border-outline-variant/30 pb-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-on-surface-variant hover:text-primary transition-colors group"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            <LetterSwapForward label="All projects" />
          </Link>
          <p className="font-mono text-xs text-on-surface-variant">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mr-2 align-middle" />
            {project.completedDate} · {project.category ?? "Data & ML"}
          </p>
        </div>

        <div className="max-w-4xl mb-10">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface tracking-tight mb-4 leading-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>
        </div>

        {project.thumbnailPath ? (
          <div className="mb-10 overflow-hidden border border-outline-variant/40">
            <Image
              src={project.thumbnailPath}
              alt={project.title}
              width={1920}
              height={1280}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 1072px"
              className="w-full h-64 sm:h-80 object-cover"
            />
          </div>
        ) : null}

        <dl className="max-w-4xl mb-14 border-t border-outline-variant/30">
          {card.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6 py-3.5 border-b border-outline-variant/30"
            >
              <dt className="font-mono text-xs text-on-surface-variant">{row.label}</dt>
              <dd className="text-sm text-on-surface">{row.value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6 py-3.5 border-b border-outline-variant/30">
            <dt className="font-mono text-xs text-on-surface-variant">Tools</dt>
            <dd className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-outline-variant/50 text-on-surface-variant text-xs px-2 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-14">
            <section id="context" className="scroll-mt-24">
              <CaseHeading title="Context" />
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {project.overview}
              </p>
            </section>

            <section id="problem" className="scroll-mt-24">
              <CaseHeading title="Problem" />
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {project.problem}
              </p>
            </section>

            <section id="approach" className="scroll-mt-24">
              <CaseHeading title="Approach" />
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {project.approach}
              </p>
            </section>

            <section id="data" className="scroll-mt-24">
              <CaseHeading title="Data" />
              <DataSection project={project} />
            </section>

            <section id="trade-offs" className="scroll-mt-24">
              <CaseHeading title="Trade-offs" />
              <TradeOffs project={project} />
            </section>

            <section id="results" className="scroll-mt-24">
              <CaseHeading
                title={
                  project.keyFindings?.length ? "Measured result" : "Results"
                }
              />
              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                {project.slug === "customer-churn-prediction"
                  ? "Final model — tuned Logistic Regression at the selected 0.35 operating threshold, measured on the untouched test set."
                  : project.keyFindings?.length
                    ? "Key metrics from this project."
                    : "No results yet — this project is currently being built. Metrics will be added only after the model is built and evaluated."}
              </p>
              <dl className="border-t border-outline-variant/30">
                {(project.keyFindings ?? []).map((finding) => (
                  <div
                    key={finding.label}
                    className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-1 sm:gap-8 py-5 border-b border-outline-variant/30 items-baseline"
                  >
                    <div>
                      <dt className="text-sm font-medium text-on-surface">
                        {finding.label}
                      </dt>
                      {finding.context ? (
                        <dd className="text-xs text-on-surface-variant mt-1">
                          {finding.context}
                        </dd>
                      ) : null}
                    </div>
                    <dd>
                      <MetricValue value={finding.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="limitations" className="scroll-mt-24">
              <CaseHeading title="Limitations" />
              <LimitationsSection project={project} />
            </section>

            <section id="next-steps" className="scroll-mt-24">
              <CaseHeading title="Next steps" />
              <NextStepsSection project={project} />
            </section>

            {project.keyLearnings.length > 0 && (
              <section id="learnings" className="scroll-mt-24">
                <CaseHeading
                  title={
                    project.status === "in-progress"
                      ? "What I am building"
                      : "What I learned"
                  }
                />
                <ul className="space-y-3">
                  {project.keyLearnings.map((learning, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                        {learning}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.githubUrl && (
              <section id="repository" className="scroll-mt-24">
                <CaseHeading title="Repository" />
                <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                  Code and documentation are maintained in the project&apos;s
                  public GitHub repository.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary text-surface hover:bg-accent-hover px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>View on GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-primary/60 text-primary hover:bg-primary/10 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
                    >
                      <span>Live demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs text-on-surface-variant border-t border-outline-variant/30 pt-5 mb-3">
                On this page
              </p>
              <nav className="space-y-2">
                {outline.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block font-mono text-xs text-on-surface-variant hover:text-primary transition-colors py-1 pl-3 border-l border-outline-variant/40 hover:border-primary"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <p className="font-mono text-xs text-on-surface-variant leading-relaxed border-t border-outline-variant/30 mt-8 pt-5">
                {project.githubUrl
                  ? "Project code and findings documented in the GitHub repository."
                  : "Project in progress; code will be published on GitHub once it is built."}
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-16 pt-8 border-t border-outline-variant/30">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium text-primary hover:underline transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <LetterSwapForward label="Return to all projects" />
          </Link>
        </div>
      </div>
    </div>
  );
}
