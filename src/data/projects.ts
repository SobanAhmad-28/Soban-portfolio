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
    slug: "smartcart-clustering-system",
    title: "SmartCart Clustering System",
    shortDescription:
      "Customer segmentation project using unsupervised learning — grouping customers by income, spending and purchase behaviour to identify distinct customer segments. Building with K-Means clustering, choosing K with Elbow Method and Silhouette Score.",
    thumbnailPath: null, // in progress — no result image yet
    tags: ["Python", "Pandas", "Scikit-learn", "K-Means", "Clustering"],
    githubUrl: "",
    liveDemoUrl: "",
    featured: true,
    category: "Unsupervised learning & clustering",
    overview:
      "Customer segmentation project using unsupervised learning — grouping customers by income, spending and purchase behaviour to identify distinct customer segments. Building with K-Means clustering, choosing K with Elbow Method and Silhouette Score. This project is currently being built, so there are no results to report yet.",
    problem:
      "Customers do not all behave the same way. The aim of this project is to group customers by income, spending and purchase behaviour so distinct customer segments can be identified and understood separately.",
    approach:
      "Building with K-Means clustering in Python with Pandas and Scikit-learn. The number of clusters, K, is being chosen with the Elbow Method and checked with Silhouette Score instead of being picked by eye.",
    keyLearnings: [
      "Grouping customers by income, spending and purchase behaviour with K-Means clustering",
      "Choosing the number of clusters, K, with the Elbow Method",
      "Checking cluster quality with Silhouette Score",
      "Interpreting each customer segment once the clusters are built",
    ],
    screenshots: [],
    completedDate: "In progress",
    status: "in-progress",
  },
  {
    slug: "credit-wise-loan-approval",
    title: "Credit Wise Loan Approval Prediction",
    shortDescription:
      "Tuned Random Forest classifier predicting loan approval, with 95.79% accuracy on 190 hold-out cases.",
    thumbnailPath: "/project-credit-wise-chart.png",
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
    thumbnailPath: "/project-churn-chart.png",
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
