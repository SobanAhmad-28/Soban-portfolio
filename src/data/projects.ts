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
      "Customer segmentation with K-Means clustering: 2,236 customers grouped into 4 segments by income, spending and purchase behaviour, with a silhouette score of 0.3984.",
    thumbnailPath: "/project-smartcart-clusters.png",
    tags: ["Python", "Pandas", "Scikit-learn", "K-Means", "Clustering", "PCA", "Streamlit"],
    githubUrl: "https://github.com/SobanAhmad-28/SmartCart-Clustering-System",
    liveDemoUrl: "",
    featured: true,
    category: "Unsupervised learning & clustering",
    overview:
      "An unsupervised learning project that groups retail customers into segments based on income, spending, purchase behaviour and household details, so offers can be planned for each group instead of treating every customer the same. The final model is a K-Means pipeline (StandardScaler + PCA + K-Means) with 4 segments, and a Streamlit app in the repository assigns a new customer to a segment.",
    problem:
      "Customers do not all behave the same way. The aim of this project is to group customers by income, spending and purchase behaviour so distinct customer segments can be identified and understood separately.",
    approach:
      "Engineered features such as Age, Customer Tenure, Total Spending and Total Children, one-hot encoded education and living pattern into 18 features, scaled them with StandardScaler and reduced them to 3 principal components with PCA. K was chosen with the Elbow Method and checked with Silhouette Score instead of being picked by eye, and K-Means was compared against Agglomerative Clustering.",
    keyLearnings: [
      "Grouping customers by income, spending and purchase behaviour with K-Means clustering",
      "Choosing the number of clusters, K, with the Elbow Method and checking it with Silhouette Score",
      "Comparing K-Means against Agglomerative Clustering, and keeping K-Means because it can assign new customers",
      "Profiling each segment in simple business terms, including which group responds to campaigns most",
      "Saving scaler, PCA and K-Means as one pipeline so the Streamlit app uses exactly what training used",
    ],
    keyFindings: [
      {
        label: "Silhouette Score",
        value: "0.3984",
        context: "K-Means, K = 4, on 2,236 customers",
      },
      {
        label: "Agglomerative Silhouette",
        value: "0.3793",
        context: "Ward linkage, K = 4 — comparison model",
      },
      {
        label: "Customer Segments",
        value: "4",
        context: "Budget Partner 821 · Premium Partner 621 · Premium Solo 351 · Budget Solo 443",
      },
      {
        label: "PCA Variance Retained",
        value: "44.95%",
        context: "3 principal components from 18 features",
      },
    ],
    screenshots: ["/project-smartcart-clusters.png"],
    completedDate: "Completed",
    status: "completed",
  },
  {
    slug: "nyc-airbnb-room-type-classification",
    title: "NYC Airbnb Room Type Classification",
    shortDescription:
      "Multiclass classification on 48,895 NYC Airbnb listings: Random Forest tuned with Optuna reaches 0.8635 test accuracy and 0.7625 macro F1, with a live Streamlit demo.",
    thumbnailPath: null,
    tags: ["Python", "Scikit-learn", "Random Forest", "Optuna", "XGBoost", "Streamlit"],
    githubUrl: "https://github.com/SobanAhmad-28/NYC-Airbnb-Room-Type-Classification",
    liveDemoUrl: "https://nyc-airbnb-room-type-classifier.streamlit.app/",
    featured: true,
    category: "Machine learning & classification",
    overview:
      "A multiclass classification project predicting the room type of a New York City Airbnb listing — Entire home/apt, Private room or Shared room — from price, location, availability and review activity. Framed as a data-quality check: when the predicted room type strongly disagrees with the listed one, the listing may be mislabelled. The final model is a Random Forest tuned with Optuna, with a live Streamlit demo.",
    problem:
      "Predicting the room type of an existing NYC Airbnb listing from its attributes, so possibly mislabelled listings can be flagged. The target is imbalanced: Shared room is only 2.4% of the 48,895 listings, so macro F1 and per-class recall matter more than accuracy alone.",
    approach:
      "Dropped leakage columns such as the listing name, which often states the room type, and kept all preprocessing inside a scikit-learn pipeline. Compared Logistic Regression, Decision Tree, Random Forest and Gradient Boosting with cross-validation, tuned the Random Forest with Optuna (20 trials, macro F1 objective), and checked an XGBoost challenger. Feature engineering and in-pipeline outlier capping improved the deployment model to 0.7662 macro F1.",
    keyLearnings: [
      "Hyperparameter tuning with Optuna and a macro F1 objective for an imbalanced multiclass target",
      "Identifying and removing leakage features before training",
      "Evaluating per-class precision and recall instead of trusting accuracy on imbalanced data",
      "Comparing a tuned Random Forest against an XGBoost challenger and keeping the better model",
      "Deploying the model as a live Streamlit app with a model card and unit tests",
    ],
    keyFindings: [
      {
        label: "Test Accuracy",
        value: "0.8635",
        context: "Optuna-tuned Random Forest, held-out test set",
      },
      {
        label: "Test Macro F1",
        value: "0.7625",
        context: "Optuna-tuned Random Forest",
      },
      {
        label: "Shared Room Recall",
        value: "0.44",
        context: "Precision 0.75 — the weakest class at 2.4% of data",
      },
      {
        label: "Dummy Baseline Macro F1",
        value: "0.228",
        context: "Majority-class baseline for comparison",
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
    title: "Customer Churn Prediction — SaiKet ML Internship",
    shortDescription:
      "Customer churn prediction on the Telco dataset (7,043 rows) during my Machine Learning Internship at SaiKet, 30 Nov-30 Dec 2026. Final model: tuned Logistic Regression with a live Streamlit demo.",
    thumbnailPath: "/project-churn.jpg",
    tags: ["Python", "Pandas", "Scikit-learn", "Logistic Regression", "Streamlit"],
    githubUrl: "https://github.com/SobanAhmad-28/Customer-Churn-Prediction",
    liveDemoUrl: "https://soban-customer-churn-prediction.streamlit.app/",
    featured: true,
    category: "Machine learning & classification",
    overview:
      "My internship project at SaiKet: a full churn prediction pipeline on the Telco customer dataset (7,043 rows), from EDA to model evaluation. The final model is a tuned Logistic Regression, evaluated on a held-out test set at a 0.35 operating threshold chosen for higher churn recall, with a live Streamlit demo.",
    problem:
      "Predicting which telecom customers are likely to churn, so retention efforts can focus on the customers most at risk.",
    approach:
      "Built an end-to-end, leak-free pipeline: data cleaning, EDA, a ColumnTransformer preprocessing pipeline, cross-validated model comparison and GridSearchCV tuning, then threshold tuning on the held-out test set. The final tuned Logistic Regression is exported as a reusable pipeline with a Streamlit web demo.",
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
        context: "Tuned Logistic Regression, threshold 0.35, held-out test set",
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
