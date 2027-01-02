// ============================================================
// PERSONAL INFORMATION — Replace all placeholder values below
// ============================================================

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  tagline: string;
  bio: string[];
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeFileName: string | null; // null = resume not yet available
  showAvailabilityBadge?: boolean; // false = hide availability badge unless explicitly enabled
  location: string;
  university: string;
  degree: string;
  graduationYear: string;
  avatarPath: string | null; // null = show initials avatar
  web3FormsAccessKey?: string; // Free access key from https://web3forms.com for background emails
}

export const personalInfo: PersonalInfo = {
  // TODO: Replace with your real first name
  firstName: "Soban",

  // TODO: Replace with your real last name
  lastName: "Ahmad",

  tagline: "Ex-ML Intern @ SaiKet Systems · B.Tech CSE (AI/ML) · Open to ML internships",

  bio: [
    // TODO: Replace with your own paragraphs
    "I am a B.Tech CSE student in Bhopal. Most of my ML learning happens outside college, in the Apna College Prime AI/ML batch I joined in November 2025. I like both halves of the work: cleaning messy data and building the model.",
    "I have completed decision tree, random forest, ensemble methods, gradient boosting and unsupervised learning — clustering (K-Means, Hierarchical, DBSCAN), PCA and anomaly detection. In deep learning I have finished Part-1: neural networks, the perceptron and multi-layered networks, including building a neuron in code, and I am continuing with PyTorch. I work with Python, Pandas, NumPy, scikit-learn, Matplotlib, Seaborn and SQL. I completed a Machine Learning internship at SaiKet Systems (Nov–Dec 2026), where I built a customer churn model with a live demo.",
    "Right now I am looking for my next ML internship. The projects above are the proof of where I am: real datasets, real numbers, and the mistakes left in where they happened.",
  ],

  // TODO: Replace with your real email
  email: "Workwithsoban@gmail.com",

  // TODO: Replace with your GitHub profile URL (or set to "" to hide)
  githubUrl: "https://github.com/SobanAhmad-28",

  // TODO: Replace with your LinkedIn profile URL (or set to "" to hide)
  linkedinUrl: "https://www.linkedin.com/in/soban-ahmad-w/",

  // Place your resume PDF in the /public folder and set the filename here
  // Set to null if you don't have a resume ready yet
  resumeFileName: "Soban_Ahmad_Resume_Dec2026.pdf",

  // Set to true to show the 'Available for Internships' status badge in hero
  showAvailabilityBadge: true,

  // TODO: Replace with your city and country
  location: "Bhopal, Madhya Pradesh, India",

  // TODO: Replace with your university name
  university: "Bhabha University Bhopal",

  degree: "B.Tech in Computer Science Engineering",

  // TODO: Replace with your expected graduation year
  graduationYear: "Expected 2029",

  // Place your photo in /public and set the path here (e.g., "/avatar.jpg")
  // Set to null to show initials instead
  avatarPath: "/soban-hero.jpg",

  // Web3Forms Access Key for direct background email sending (get free at https://web3forms.com)
  web3FormsAccessKey: "",
};
