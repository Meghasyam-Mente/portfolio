// All site content lives here. Edit this file; the components never need to change.
export type Status = "Complete" | "In progress" | "Planned";
export type Project = {
  title: string; summary: string; details: string[]; tags: string[];
  status: Status; github?: string; demo?: string; // add links when ready; empty hides the button
};

export const profile = {
  name: "Meghasyam Mente",
  roles: ["Data Analyst", "Machine Learning Practitioner", "Software Engineer"],
  tagline: "6+ years working with Oracle SQL, Python, and production data on Medicaid financial systems. Now building AI and analytics projects.",
  email: "meghasyam2611@gmail.com",
  linkedin: "https://www.linkedin.com/in/meghasyam-mente-42173b12a",
  github: "https://github.com/Meghasyam-Mente",
};

export const projects: Project[] = [
  { title: "Heart Disease Risk Classification", status: "Complete",
    summary: "Compared Logistic Regression and Random Forest on the 4,240-record Framingham Heart Study dataset.",
    details: ["Cleaned data, imputed missing values, encoded features, stratified 80/20 split.",
      "Logistic Regression performed best (test ROC AUC 0.70); class weighting raised its recall from 5% to 60% while precision fell from 41% to 25%."],
    tags: ["Python", "scikit-learn", "Machine Learning"], github: "https://github.com/Meghasyam-Mente/healthcare-classification" },
  { title: "Power BI Dashboard", status: "Complete",
    summary: "Two-page interactive dashboard on the cleaned Framingham data and model predictions.",
    details: ["Heart disease rate by age, blood pressure, and cholesterol, with slicers and DAX measures.", "Model performance page with a confusion matrix."],
    tags: ["Power BI", "DAX", "Data Visualization"], github: "https://github.com/Meghasyam-Mente/healthcare-classification/tree/main/bi" },
  { title: "RAG Pipeline with Evaluation", status: "Complete",
    summary: "Retrieval-augmented generation pipeline built from scratch, with a 15-question evaluation harness and a held-out set.",
    details: ["Heading-aware chunking, TF-IDF and MiniLM embeddings, NumPy and ChromaDB vector search.",
      "TF-IDF retrieval (hit@3: 12 of 15) outperformed MiniLM (10 of 15) on this small corpus."],
    tags: ["Python", "RAG", "ChromaDB"], github: "https://github.com/Meghasyam-Mente/rag-qa" },
  { title: "Self-Updating Tableau Dashboard", status: "Planned",
    summary: "Public healthcare data pulled by a scheduled script into a Google Sheet that a Tableau Public dashboard refreshes from automatically.",
    details: ["Automated pipeline with scheduled runs; no manual refresh."],
    tags: ["Tableau", "Python", "Data Visualization"] },
  { title: "LLM Fine-Tuning with LoRA", status: "Planned",
    summary: "Specialize a pretrained language model for text classification by training a small set of added parameters.",
    details: ["Hugging Face and PEFT, with before/after evaluation on held-out data."],
    tags: ["Python", "LLM", "Machine Learning"] },
  { title: "This Portfolio Website", status: "In progress",
    summary: "Responsive, interactive portfolio built with React, TypeScript, HTML, CSS, JavaScript, and Bootstrap.",
    details: ["Light/dark theme, filterable projects, searchable skills."],
    tags: ["React", "TypeScript", "Web"] },
];

export const skills: Record<string, string[]> = {
  "Data & Analytics": ["SQL", "Oracle SQL", "PL/SQL", "Python", "Pandas", "NumPy", "Power BI", "Tableau", "Data cleaning", "Data validation"],
  "Machine Learning & AI": ["scikit-learn", "Model evaluation", "Hugging Face", "PEFT/LoRA", "PyTorch", "RAG", "Prompt engineering"],
  "Web": ["HTML", "CSS", "Bootstrap", "JavaScript", "TypeScript", "React", "Django"],
  "Tools": ["Git", "Azure DevOps", "Jenkins", "Jira", "Agile", "IBM Work Scheduler"],
  "Languages": ["C", "C++", "C#", "Bash"],
};

export const experience = [
  { role: "Professional Application Designer", org: "Gainwell Technologies", dates: "Jan 2024 – Present",
    points: ["Support Medicaid financial systems in production, including batch failures and data mismatches.",
      "Deliver Change Orders from requirements to release, testing C and Oracle SQL across DEV, QA, UAT, and PROD.",
      "Use GitHub Copilot Agent Mode to speed code changes, builds, and tests."] },
  { role: "Graduate Research Assistant", org: "Virginia Tech, VT MEMS Lab", dates: "May 2022 – Aug 2022",
    points: ["Built a Django app to analyze experimental CSV data with Python extraction and visualization."] },
  { role: "Software Engineer", org: "Venture Needs Soft-Tech Pvt. Ltd.", dates: "Oct 2019 – Jul 2021",
    points: ["Optimized Oracle SQL and PL/SQL queries; automated batch jobs and backend pipelines.", "Developed C and Unix/Linux programs for telecom and embedded platforms."] },
  { role: "Embedded Engineer", org: "L&T Technology Services", dates: "Nov 2018 – Sep 2019",
    points: ["Developed middleware and platform components; automated CI pipelines with build and deployment scripts."] },
];
