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
  github: "", // e.g. "https://github.com/your-username"
};

export const projects: Project[] = [
  { title: "Heart Disease Risk Classification", status: "In progress",
    summary: "Compared Logistic Regression and Random Forest on the 4,240-record Framingham Heart Study dataset.",
    details: ["Cleaned data, imputed missing values, encoded features, stratified train/test split.",
      "Scored models on precision, recall, F1, and ROC AUC, with class weighting for the 15% positive cases."],
    tags: ["Python", "scikit-learn", "Machine Learning"] },
  { title: "Power BI and Tableau Dashboards", status: "Planned",
    summary: "Interactive dashboards on the cleaned Framingham data and model predictions.",
    details: ["Heart disease rate by age, blood pressure, cholesterol, and smoking status.", "Model performance comparison page."],
    tags: ["Power BI", "Tableau", "Data Visualization"] },
  { title: "LLM Fine-Tuning with LoRA", status: "Planned",
    summary: "Specialize a pretrained language model for text classification by training a small set of added parameters.",
    details: ["Hugging Face and PEFT, with before/after evaluation on held-out data."],
    tags: ["Python", "LLM", "Machine Learning"] },
  { title: "RAG Question Answering Pipeline", status: "Planned",
    summary: "Ground LLM answers in source documents with chunking, embeddings, and vector search.",
    details: ["Evaluation harness that scores retrieval and answer accuracy separately."],
    tags: ["Python", "LLM", "RAG"] },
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
