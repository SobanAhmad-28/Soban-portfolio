import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { projects, type Project } from "@/data/projects";
import { ArrowLeft, ExternalLink, Table, CheckCircle2 } from "lucide-react";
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
              url: "/og-image.jpg",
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
      images: [project.thumbnailPath ?? "/og-image.jpg"],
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
      { label: "Model", value: "Gradient Boosting vs Logistic Regression" },
      { label: "Headline result", value: "ROC-AUC 0.845, initial pipeline version" },
      { label: "Status", value: "In progress — rebuilding the model by hand" },
    ];
  }
  return [
    { label: "Dataset", value: "Brazilian Olist e-commerce" },
    { label: "Model", value: "SQL analysis in MySQL Workbench" },
    { label: "Headline result", value: "Health & Beauty leading category, 1,233,131.72" },
    { label: "Status", value: "Completed" },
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
          relatively similar performance across male and female groups; a
          fuller check across more groups is the honest next step.
        </p>
      </div>
    );
  }
  if (project.slug === "customer-churn-prediction") {
    return (
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          The first version was built to get an end-to-end pipeline running —
          EDA, cleaning, features, training, evaluation — in notebooks 00–06.
          I kept the simple Logistic Regression baseline next to Gradient
          Boosting instead of discarding it, so the comparison stays honest:
          73.7% accuracy against 79.7%.
        </p>
        <p>
          I am rebuilding the model by hand now so I understand every step,
          and the scores on this page will change after the rebuild.
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
      <p>
        The analysis is descriptive: it answers what happened in the data —
        which months peaked, which categories led, which sellers
        concentrated — not what will happen next. No forecast or
        recommendation model was built on top of it.
      </p>
      <p>
        Every figure here comes only from delivered orders. Cancelled and
        pending orders were excluded on purpose, so the sales numbers describe
        confirmed transactions, not intent.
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

  const isOlist = project.slug === "olist-ecommerce-sql-analysis";
  const card = modelCard(project);

  const outline: { href: string; label: string }[] = [
    { href: "#context", label: "Context" },
    { href: "#problem", label: "Problem" },
    { href: "#approach", label: "Approach" },
  ];
  if (isOlist) {
    outline.push({ href: "#dataset", label: "Dataset & schema" });
    outline.push({ href: "#queries", label: "SQL queries" });
  }
  outline.push(
    { href: "#trade-offs", label: "Trade-offs & next steps" },
    { href: "#results", label: "Measured result" },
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
        </div>

        {project.thumbnailPath ? (
          <div className="mb-10 overflow-hidden border border-outline-variant/40">
            <img
              src={project.thumbnailPath}
              alt={project.title}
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
              <dt className="font-mono text-xs text-outline">{row.label}</dt>
              <dd className="text-sm text-on-surface">{row.value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6 py-3.5 border-b border-outline-variant/30">
            <dt className="font-mono text-xs text-outline">Tools</dt>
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
                        <tr className="border-b border-outline-variant/30 text-outline">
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

            <section id="trade-offs" className="scroll-mt-24">
              <CaseHeading title="Trade-offs & next steps" />
              <TradeOffs project={project} />
            </section>

            <section id="results" className="scroll-mt-24">
              <CaseHeading title="Measured result" />
              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                {project.slug === "customer-churn-prediction"
                  ? "Initial pipeline version — these scores will change after the rebuild."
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
                        <dd className="text-xs text-outline mt-1">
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
              <p className="font-mono text-xs text-outline border-t border-outline-variant/30 pt-5 mb-3">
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
              <p className="font-mono text-xs text-outline leading-relaxed border-t border-outline-variant/30 mt-8 pt-5">
                {project.githubUrl
                  ? "Project code and findings documented in the GitHub repository."
                  : "Project in progress; code will be published on GitHub after the rebuild."}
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
