import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { projects, type Project } from "@/data/projects";
import { ArrowLeft, ExternalLink, Table, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import LetterSwapForward from "@/components/ui/letter-swap";
import NumberTicker from "@/components/ui/NumberTicker";
import ThresholdSlider from "@/components/ui/ThresholdSlider";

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

function CaseHeading({ title, index }: { title: string; index?: string }) {
  return (
    <h2 className="mb-4 flex items-baseline gap-3 font-display text-2xl font-semibold tracking-tight text-on-surface">
      {index ? (
        <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
          {index} ·
        </span>
      ) : null}
      {title}
    </h2>
  );
}

// Splits a finding like "95.79%" or "987,765.37" into a number plus the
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
      { label: "Model", value: "Tuned Logistic Regression, threshold 0.35" },
      { label: "Headline result", value: "77.64% accuracy · 71.39% churn recall · ROC-AUC 0.8449" },
      { label: "Status", value: "Completed — live demo" },
    ];
  }
  return [
    { label: "Dataset", value: "SmartCart customers, 2,240 rows" },
    { label: "Model", value: "K-Means clustering, K by Elbow + Silhouette" },
    { label: "Headline result", value: "No numbers yet — honestly" },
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
          at 89.39%. For a loan decision that means some risky applications get flagged as approvable — a real cost, not a free win.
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
          Several models were compared on the same held-out test set, and the threshold was chosen on that set too — so these scores are a comparison, not a blind final exam.
          Tuned Logistic Regression was kept as the final model, and the
          decision threshold was lowered from 0.50 to 0.35 so more leavers
          are caught — recall was ranked above accuracy.
        </p>
        <p>
          The trade-off is visible in the numbers: precision 56.21% against
          churn recall 71.39%. That is deliberate, not a mistake.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
      <p>
        There is no answer key in clustering, so there is no accuracy to
        report. The open decision is K — how many segments — and it will be
        chosen with the Elbow Method and checked with Silhouette Score, not
        picked by eye.
      </p>
      <p>
        Until the clusters are built and checked, this page reports no
        segment sizes and no scores.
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
          The Telco customer dataset — 7,043 rows — worked through in
          from EDA and cleaning to training and evaluation.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
      <p>
        SmartCart customer records — 2,240 customers grouped by income,
        spending and purchase behaviour. The project is being built now, so
        the data section will grow with the analysis.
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
          Old data from one company. Customers who leave without warning
          signs are missed, and a single snapshot cannot show change over
          time.
        </p>
        <p>
          Real use would need rechecking on fresh data and costing the
          threshold trade-off before acting on a prediction.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
      <p>
        Clusters describe groups in this dataset; they are not predictions
        about individual customers.
      </p>
      <p>
        Segment names and sizes will only be reported after the clusters are
        built and checked — nothing here is estimated in advance, and the
        segments describe confirmed behaviour in the data,
        not intent.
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
          Add a cost-based threshold check: what a false alarm costs
          against what a saved customer is worth.
        </p>
        <p>
          Recheck the model on fresher data before trusting it further.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
      <p>
        Finish the clustering, choose K with Elbow and Silhouette, and
        profile each segment.
      </p>
      <p>
        Publish the notebook and segment sizes here once they are checked.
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

  const isOlist = false;
  const card = modelCard(project);

  const outline: { href: string; label: string }[] = [
    { href: "#context", label: "Context" },
    { href: "#problem", label: "Problem" },
    { href: "#data", label: "Data" },
    { href: "#approach", label: "Method" },
  ];
  if (isOlist) {
    outline.push({ href: "#dataset", label: "Dataset & schema" });
    outline.push({ href: "#queries", label: "SQL queries" });
  }
  outline.push(
    { href: "#results", label: "Evaluation" },
    { href: "#trade-offs", label: "Failures" },
    { href: "#limitations", label: "Limitations" },
    { href: "#next-steps", label: "Next steps" },
    { href: "#learnings", label: "What I learned" }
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
          {project.liveDemoUrl || project.githubUrl ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-on-surface px-6 py-3 text-sm font-semibold text-surface transition-colors hover:bg-primary hover:text-white"
                >
                  Live demo
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : null}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-outline px-6 py-3 text-sm font-medium text-on-surface transition-colors hover:border-primary hover:text-primary"
                >
                  <GithubIcon className="h-4 w-4" />
                  Code on GitHub
                </a>
              ) : null}
            </div>
          ) : null}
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
              <CaseHeading title="Problem" index="01" />
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {project.problem}
              </p>
            </section>

            <section id="data" className="scroll-mt-24">
              <CaseHeading title="Data" index="02" />
              <DataSection project={project} />
            </section>

            <section id="approach" className="scroll-mt-24">
              <CaseHeading title="Method" index="03" />
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {project.approach}
              </p>
            </section>

            {isOlist && (
              <section id="dataset" className="scroll-mt-24">
                <CaseHeading title="Dataset & schema" />
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6">
                  Five core tables from the Brazilian Olist database, joined on
                  order, product, seller and review keys.
                </p>
                <div className="border border-outline-variant/40 overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-outline-variant/30 flex items-center gap-2 font-mono text-xs text-on-surface">
                    <Table className="h-4 w-4 text-primary" />
                    Relational tables analysed
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse font-mono text-xs">
                      <thead>
                        <tr className="border-b border-outline-variant/30 text-on-surface-variant">
                          <th className="py-2.5 px-4 font-medium">Table</th>
                          <th className="py-2.5 px-4 font-medium">Key identifiers</th>
                          <th className="py-2.5 px-4 font-medium">What it answers</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/20 text-on-surface-variant">
                        <tr>
                          <td className="py-2.5 px-4 font-medium text-primary">orders</td>
                          <td className="py-2.5 px-4">order_id, customer_id</td>
                          <td className="py-2.5 px-4">Delivered-order filtering and timestamps</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-medium text-primary">order_items</td>
                          <td className="py-2.5 px-4">order_id, product_id, seller_id</td>
                          <td className="py-2.5 px-4">Item prices, freight values, line metrics</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-medium text-primary">products</td>
                          <td className="py-2.5 px-4">product_id</td>
                          <td className="py-2.5 px-4">Category classification and rankings</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-medium text-primary">sellers</td>
                          <td className="py-2.5 px-4">seller_id, seller_city, seller_state</td>
                          <td className="py-2.5 px-4">Seller revenue and concentration</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-4 font-medium text-primary">order_reviews</td>
                          <td className="py-2.5 px-4">review_id, order_id</td>
                          <td className="py-2.5 px-4">Review scores, 1–5</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {isOlist && (
              <section id="queries" className="scroll-mt-24">
                <CaseHeading title="SQL queries" />
                <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6">
                  Monthly sales were counted only from delivered orders, using
                  joins across orders, items, products, sellers and reviews,
                  grouped by month and ranked by revenue.
                </p>
                <div className="bg-surface-container-low border border-outline-variant/40 overflow-hidden">
                  <div className="px-4 py-2 border-b border-outline-variant/30 font-mono text-xs text-on-surface-variant">
                    monthly_sales_and_categories.sql — MySQL · MySQL Workbench
                  </div>
                  <pre className="p-4 font-mono text-xs leading-relaxed overflow-x-auto text-on-surface-variant">
                    <code>{`-- 1. Monthly delivered-order product sales
SELECT
    DATE_FORMAT(o.order_delivered_customer_date, '%Y-%m') AS sales_month,
    ROUND(SUM(oi.price), 2) AS total_product_sales,
    COUNT(DISTINCT o.order_id) AS total_delivered_orders
FROM orders o
JOIN order_items oi ON o.order_id = oi.order_id
WHERE o.order_status = 'delivered'
  AND o.order_delivered_customer_date IS NOT NULL
GROUP BY sales_month
ORDER BY total_product_sales DESC;

-- 2. Top product categories by revenue
SELECT
    p.product_category_name,
    ROUND(SUM(oi.price), 2) AS total_category_sales,
    COUNT(oi.order_item_id) AS items_sold
FROM order_items oi
JOIN products p ON oi.product_id = p.product_id
JOIN orders o ON oi.order_id = o.order_id
WHERE o.order_status = 'delivered'
GROUP BY p.product_category_name
ORDER BY total_category_sales DESC
LIMIT 10;`}</code>
                  </pre>
                </div>
              </section>
            )}

            <section id="results" className="scroll-mt-24">
              <CaseHeading title="Evaluation" index="04" />
              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                {project.slug === "customer-churn-prediction"
                  ? "Final model on the held-out test set, threshold 0.35 chosen on the same set."
                  : "Key metrics from this project."}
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
              {project.slug === "customer-churn-prediction" ? (
                <div className="mt-8">
                  <ThresholdSlider />
                </div>
              ) : null}
            </section>

            <section id="trade-offs" className="scroll-mt-24">
              <CaseHeading title="Failures & trade-offs" index="05" />
              <TradeOffs project={project} />
            </section>

            <section id="limitations" className="scroll-mt-24">
              <CaseHeading title="Limitations" index="06" />
              <LimitationsSection project={project} />
            </section>

            <section id="next-steps" className="scroll-mt-24">
              <CaseHeading title="Next steps" />
              <NextStepsSection project={project} />
            </section>

            {project.keyLearnings.length > 0 && (
              <section id="learnings" className="scroll-mt-24">
                <CaseHeading title="What I learned" />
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
                  : "Project in progress; code will be published on GitHub when it is built."}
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
