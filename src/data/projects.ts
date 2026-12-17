// ============================================================
// PROJECTS — Add your real projects here
// ============================================================

export interface ProjectKeyFinding {
  label: string;
  value: string;
  context?: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  thumbnailPath: string | null; // null = show placeholder
  tags: string[];
  githubUrl: string; // "" = not available
  liveDemoUrl: string; // "" = not available
  featured: boolean;
  category?: string; // e.g. "SQL & relational analytics" or "Data cleaning & EDA"
  overview: string;
  problem: string;
  approach: string;
  keyLearnings: string[];
  keyFindings?: ProjectKeyFinding[];
  screenshots: string[];
  completedDate: string; // e.g. "Completed" or "In Progress"
  status: "completed" | "in-progress";
}

export const projects: Project[] = [
  {
    slug: "olist-ecommerce-sql-analysis",
    title: "Olist E-commerce SQL Analysis",
    shortDescription:
      "Analyzed e-commerce order-item metrics, monthly delivered-order sales, top-performing product categories, seller performance, and customer review ratings using SQL.",
    thumbnailPath: "/project-olist.jpg",
    tags: ["MySQL", "SQL", "MySQL Workbench"],
    githubUrl: "https://github.com/SobanAhmad-28/Olist-Ecommerce-Sql-Analysis",
    liveDemoUrl: "",
    featured: true,
    category: "SQL & relational analytics",
    overview:
      "A relational database analysis of the Brazilian Olist E-commerce dataset using MySQL and MySQL Workbench. Evaluated transactional order-item metrics, monthly delivered-order sales trajectories, top-performing product categories, merchant volume distributions, and customer satisfaction review scores.",
    problem:
      "Investigating e-commerce sales cycles, revenue distribution across product verticals, individual seller performance variations, and customer review rating patterns through structured SQL queries and multi-table joins.",
    approach:
      "Formulated multi-table relational joins, aggregate functions, and temporal date filters in MySQL Workbench to query delivered orders, calculate monthly sales timelines, rank product category revenues, evaluate seller concentrations, and compute average review ratings.",
    keyLearnings: [
      "Multi-table relational joins across orders, order items, products, sellers, and customer reviews in MySQL",
      "Monthly time-series sales aggregation identifying peak sales volume (November 2017: 987,765.37)",
      "Category revenue ranking establishing Health & Beauty as the leading category (1,233,131.72)",
      "Merchant sales metrics analyzing top seller performance (226,987.93) and customer review rating distributions (~4.09/5)",
      "Writing structured, readable, and reproducible analytical SQL queries using MySQL Workbench",
    ],
    keyFindings: [
      {
        label: "Highest Monthly Sales",
        value: "987,765.37",
        context: "November 2017 (Delivered order sales peak during Black Friday)",
      },
      {
        label: "Leading Product Category",
        value: "1,233,131.72",
        context: "Health & Beauty (Top grossing category across all products)",
      },
      {
        label: "Top Seller Product Sales",
        value: "226,987.93",
        context: "Highest individual merchant product sales volume recorded",
      },
      {
        label: "Average Review Score",
        value: "4.09 / 5",
        context: "Overall customer review rating across delivered orders",
      },
    ],
    screenshots: [],
    completedDate: "Completed",
    status: "completed",
  },
  {
    slug: "credit-wise-loan-approval",
    title: "Credit Wise Loan Approval Prediction",
    shortDescription:
      "Tuned Random Forest classifier predicting loan approval, with 95.79% accuracy on 190 hold-out cases.",
    thumbnailPath: "/project-credit-wise.jpg",
    tags: ["Python", "Scikit-learn", "Random Forest", "Pandas", "Matplotlib"],
    githubUrl: "https://github.com/SobanAhmad-28/Credit-Wise-Loan-Approval",
    liveDemoUrl: "",
    featured: true,
    category: "Machine learning & classification",
    overview:
      "A machine learning classification project predicting loan approval decisions from applicant financial and demographic information. Compared Logistic Regression, K-Nearest Neighbours, Naive Bayes, Decision Tree and Random Forest, then tuned the Random Forest with RandomizedSearchCV.",
    problem:
      "Predicting whether a loan application will be approved, so lending decisions can be supported by applicant income, credit score, loan amount and debt-to-income ratio.",
    approach:
      "Cleaned and preprocessed the loan data, trained and compared five classification algorithms, tuned the Random Forest with RandomizedSearchCV, and evaluated it with accuracy, precision, recall, F1 and ROC-AUC, including an initial fairness check.",
    keyLearnings: [
      "Comparing multiple classifiers before selecting a tuned Random Forest model",
      "Hyperparameter tuning with RandomizedSearchCV",
      "Evaluating classification with precision, recall, F1 and ROC-AUC, not accuracy alone",
      "Debt-to-income ratio was the most influential feature, followed by credit score",
      "An initial fairness check showed relatively similar performance across male and female groups",
    ],
    keyFindings: [
      {
        label: "Accuracy",
        value: "95.79%",
        context: "Tuned Random Forest on 190 hold-out cases",
      },
      {
        label: "Precision",
        value: "89.39%",
        context: "Tuned Random Forest",
      },
      {
        label: "Recall",
        value: "98.33%",
        context: "Tuned Random Forest",
      },
      {
        label: "F1-Score",
        value: "93.65%",
        context: "Tuned Random Forest",
      },
      {
        label: "ROC-AUC",
        value: "98.21%",
        context: "Tuned Random Forest",
      },
    ],
    screenshots: [],
    completedDate: "Completed",
    status: "completed",
  },
  {
    slug: "customer-churn-prediction",
    title: "Customer Churn Prediction — Saiket ML Internship",
    shortDescription:
      "Customer churn prediction on the Telco dataset (7,043 rows) during my Machine Learning Internship at Saiket, 30 Nov-30 Dec 2026. Final model: tuned Logistic Regression with a live Streamlit demo.",
    thumbnailPath: "/project-churn.jpg",
    tags: ["Python", "Pandas", "Scikit-learn", "Logistic Regression", "Streamlit"],
    githubUrl: "https://github.com/SobanAhmad-28/Customer-Churn-Prediction",
    liveDemoUrl: "https://soban-customer-churn-prediction.streamlit.app/",
    featured: true,
    category: "Machine learning & classification",
    overview:
      "My internship project at Saiket: a full churn prediction pipeline on the Telco customer dataset (7,043 rows), from EDA to model evaluation. The final model is a tuned Logistic Regression, evaluated on an untouched test set at a 0.35 operating threshold chosen for higher churn recall, with a live Streamlit demo.",
    problem:
      "Predicting which telecom customers are likely to churn, so retention efforts can focus on the customers most at risk.",
    approach:
      "Built an end-to-end, leak-free pipeline: data cleaning, EDA, a ColumnTransformer preprocessing pipeline, cross-validated model comparison and GridSearchCV tuning, then threshold tuning on the untouched test set. The final tuned Logistic Regression is exported as a reusable pipeline with a Streamlit web demo.",
    keyLearnings: [
      "End-to-end churn pipeline from EDA to evaluation, with preprocessing inside a leak-free pipeline",
      "Handling class imbalance and evaluating with churn recall, not accuracy alone",
      "Tuning models with cross-validation and choosing an operating threshold for the business cost of missed churners",
      "Shipping the model as a live Streamlit demo anyone can try in the browser",
    ],
    keyFindings: [
      {
        label: "Accuracy",
        value: "77.64%",
        context: "Tuned Logistic Regression, threshold 0.35, untouched test set",
      },
      {
        label: "Churn Recall",
        value: "71.39%",
        context: "Tuned Logistic Regression, threshold 0.35",
      },
      {
        label: "Precision",
        value: "56.21%",
        context: "Tuned Logistic Regression, threshold 0.35",
      },
      {
        label: "F1-Score",
        value: "62.90%",
        context: "Tuned Logistic Regression, threshold 0.35",
      },
      {
        label: "ROC-AUC",
        value: "0.8449",
        context: "Tuned Logistic Regression",
      },
    ],
    screenshots: [],
    completedDate: "Final model ready",
    status: "completed",
  },
];
