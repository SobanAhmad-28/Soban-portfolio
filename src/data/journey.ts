// ============================================================
// LEARNING JOURNEY — Add your real milestones chronologically
// ============================================================

export interface Milestone {
  date: string; // e.g. "2024-08"
  title: string;
  description: string;
  icon: "graduation-cap" | "code" | "book-open" | "award" | "briefcase" | "rocket";
  type: "education" | "achievement" | "certification" | "project" | "experience";
}

export const milestones: Milestone[] = [
  // TODO: Replace the date and university with your real details
  {
    date: "2025-08",
    title: "Started B.Tech in Computer Science Engineering",
    description: "Began studying Computer Science Engineering, building foundations in programming and mathematics.",
    icon: "graduation-cap",
    type: "education",
  },
  {
    date: "2026-06",
    title: "Started Learning Python",
    description: "Began learning Python programming and exploring its applications in data science and automation.",
    icon: "code",
    type: "achievement",
  },
  {
    date: "2026-09",
    title: "First Data Analysis Project",
    description: "Started the Olist E-commerce SQL Analysis project, practising data cleaning and exploration with Pandas.",
    icon: "rocket",
    type: "project",
  },
  {
    date: "2026-10",
    title: "Completed Tata iQ Forage programme",
    description: "Completed the Tata iQ Forage job simulation in October 2026.",
    icon: "award",
    type: "achievement",
  },
  {
    date: "2026-11",
    title: "Built Credit Wise Loan Approval model",
    description: "Tuned Random Forest classifier with 95.79% accuracy on 190 hold-out cases.",
    icon: "rocket",
    type: "project",
  },
  {
    date: "2026-11",
    title: "Started ML Internship at SaiKet",
    description: "Machine Learning Intern (remote), 30 Nov-30 Dec 2026. Working on Customer Churn Prediction on the Telco dataset.",
    icon: "briefcase",
    type: "experience",
  },
  {
    date: "2026-12",
    title: "Completed Gradient Boosting",
    description: "Finished supervised learning: decision tree, random forest, ensemble methods and gradient boosting.",
    icon: "book-open",
    type: "achievement",
  },
  {
    date: "2026-12",
    title: "Completed Unsupervised Learning",
    description:
      "Finished unsupervised learning: K-Means, hierarchical clustering, DBSCAN, PCA and anomaly detection (Isolation Forest, LOF).",
    icon: "book-open",
    type: "achievement",
  },
  {
    date: "2026-12",
    title: "Deep Learning Part-1 Done",
    description:
      "Covered neural networks, the perceptron and multi-layered networks; set up PyTorch and built a neuron in code. Deep learning continues.",
    icon: "book-open",
    type: "achievement",
  },
];
