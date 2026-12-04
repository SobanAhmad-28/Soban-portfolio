// ============================================================
// SKILLS — Update these lists as you learn new technologies
// ============================================================

export interface Skill {
  name: string;
  category: "language" | "framework" | "tool" | "concept";
}

export interface SkillsData {
  /** Technologies you have used in actual projects */
  practising: Skill[];
  /** Technologies you are currently studying or experimenting with */
  learning: Skill[];
}

export const skillsData: SkillsData = {
  practising: [
    { name: "Python", category: "language" },
    { name: "Pandas", category: "framework" },
    { name: "NumPy", category: "framework" },
    { name: "Scikit-learn", category: "framework" },
    { name: "SQL", category: "language" },
    { name: "MySQL", category: "tool" },
    { name: "Matplotlib", category: "framework" },
    { name: "Seaborn", category: "framework" },
  ],

  learning: [
    { name: "Machine Learning", category: "concept" },
    { name: "Gradient Boosting", category: "concept" },
  ],
};
