// All site content lives in this file. Edit the text here; the components never need to change.
export type Status = "Complete" | "In progress" | "Planned";
export type Project = {
  title: string; summary: string; details: string[]; tags: string[];
  status: Status; github?: string; demo?: string; // a missing link hides its button
};
export type Entry = {
  id: string; kind: "work" | "education"; badge: string;
  org: string; title: string; dates: string; points: string[]; tags: string[];
};
export type Hobby = { name: string; note: string };

export const profile = {
  name: "Meghasyam Mente",
  headline: "Data & AI Analyst",
  intro: "6+ years working with Oracle SQL, Python, and production data on Medicaid financial systems. I build machine learning models, dashboards, and retrieval systems that turn data into answers.",
  email: "meghasyam2611@gmail.com",
  linkedin: "https://www.linkedin.com/in/meghasyam-mente-42173b12a",
  github: "https://github.com/Meghasyam-Mente",
};

// DRAFT: rewrite these in your own voice. Keep every sentence true.
export const why = {
  paragraphs: [
    "My career has been in software engineering, most recently supporting Medicaid financial systems at Gainwell, where I resolve data mismatches and batch failures in production. That work made me curious about the questions the data itself can answer.",
    "So I started building projects to find out: a heart disease risk model, a Power BI dashboard, and a retrieval system that I evaluated question by question. Each one is on GitHub with its results, including where it did not work well.",
    "I want to move into a role where I analyze data and build AI-assisted tools full time, and I am working through the skills that requires.",
  ],
  learning: [
    "Tableau dashboards that refresh automatically",
    "Fine-tuning language models with LoRA",
    "Hybrid retrieval for RAG systems",
  ],
};

// Add 3 to 5 real interests. The Interests section stays hidden while this list is empty.
export const hobbies: Hobby[] = [
  { name: "Pickleball", note: "Fast, social, and easy to pick up. A good way to stay active." },
  { name: "Chess", note: "A game of planning ahead and learning from every game." },
];
export const timeline: Entry[] = [
  { id: "gainwell", kind: "work", badge: "G", org: "Gainwell Technologies", title: "Professional Application Designer", dates: "Jan 2024 – Present",
    points: [
      "Support mission-critical Medicaid financial subsystems in production, including on-call response to batch failures, data mismatches, and processing delays.",
      "Query and analyze healthcare financial data to support client reporting and regulatory compliance.",
      "Lead Change Orders from requirements to production release: gather requirements from business users, write technical specifications, and develop and test C programs and Oracle SQL across DEV, QA, UAT, and PROD.",
      "Validated and monitored batch jobs with IBM Work Scheduler during a Unix-to-Linux migration, fixing performance gaps and platform-specific defects.",
      "Use GitHub Copilot Agent Mode and other AI-assisted tools to implement code changes, run builds, and execute tests.",
      "Manage code and hotfixes with Git on Azure DevOps and run Coverity static analysis before release.",
    ],
    tags: ["Oracle SQL", "C", "Unix/Linux", "IBM Work Scheduler", "Git", "Azure DevOps"] },
  { id: "vt-ra", kind: "work", badge: "VT", org: "Virginia Tech, VT MEMS Lab", title: "Graduate Research Assistant", dates: "May 2022 – Aug 2022",
    points: [
      "Built a Django web application to analyze experimental CSV data.",
      "Wrote Python for data extraction, visualization, and graph-based analytics.",
      "Developed circuit designs in KiCad for hardware-software integration.",
    ],
    tags: ["Python", "Django", "Data Visualization", "KiCad"] },
  { id: "vt-edu", kind: "education", badge: "VT", org: "Virginia Tech", title: "Master of Engineering, Computer Engineering", dates: "Jan 2022 – Dec 2023 · Blacksburg, VA",
    points: ["Coursework: Machine Learning, Data Science, Cybersecurity, IoT, VLSI, Analog IC Design."],
    tags: ["Machine Learning", "Data Science"] },
  { id: "venture", kind: "work", badge: "VN", org: "Venture Needs Soft-Tech Pvt. Ltd.", title: "Embedded Software Engineer", dates: "Oct 2019 – Jul 2021",
    points: [
      "Designed and optimized complex Oracle SQL and PL/SQL queries.",
      "Automated batch jobs and backend processing pipelines.",
      "Developed and tested C and Unix/Linux programs for telecom and embedded platforms in Agile teams.",
      "Built TR-069 features including Smart eMMC health monitoring, and fixed DVB audio defects in production firmware.",
    ],
    tags: ["Oracle SQL", "PL/SQL", "C", "Agile"] },
  { id: "lt", kind: "work", badge: "L&T", org: "L&T Technology Services", title: "Embedded Software Engineer", dates: "Nov 2018 – Sep 2019",
    points: [
      "Developed middleware and core platform components for Project Vantage.",
      "Automated CI pipelines with build and deployment scripts.",
      "Coordinated with the team on development and validation of user stories (DVB, DOCSIS) using PuTTY, Jenkins, and Git.",
      "Worked on Project Simsat, contributing to the Android Radio Interface Layer (RIL), the bridge between the Android phone framework services and the hardware, using C and C++.",
      "Built AR/VR proof-of-concept apps with Unity and Microsoft HoloLens.",
    ],
    tags: ["C/C++", "CI", "Android"] },
  { id: "lpu", kind: "education", badge: "LPU", org: "Lovely Professional University", title: "Bachelor of Technology, ECE", dates: "2013 – 2017 · Punjab, India",
    points: ["Projects: FPGA-based Healthcare Monitoring System; Home Automation using Microcontrollers (I2C, SPI, CAN)."],
    tags: ["FPGA", "Microcontrollers"] },
];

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
  { title: "Data Analyst AI Agent", status: "Planned",
    summary: "An agent that plans, queries a healthcare dataset with safe SQL and chart tools, checks its own results, and answers in plain language.",
    details: ["Tool-calling loop with step limits, read-only SQL guard, and error recovery.", "Evaluated on questions with answers computed independently from the data."],
    tags: ["Python", "AI Agents", "Data Analysis"] },
  { title: "LLM Fine-Tuning with LoRA", status: "Planned",
    summary: "Specialize a pretrained language model for text classification by training a small set of added parameters.",
    details: ["Hugging Face and PEFT, with before/after evaluation on held-out data."],
    tags: ["Python", "LLM", "Machine Learning"] },
];

export const skills: Record<string, string[]> = {
  "Data & Analytics": ["SQL", "Oracle SQL", "PL/SQL", "Python", "Pandas", "NumPy", "Power BI", "Tableau", "Data cleaning", "Data validation"],
  "Machine Learning & AI": ["scikit-learn", "Model evaluation", "Hugging Face", "PEFT/LoRA", "PyTorch", "RAG", "Prompt engineering"],
  "Web": ["HTML", "CSS", "Bootstrap", "JavaScript", "TypeScript", "React", "Django"],
  "Certifications": ["Wireless Communications", "Advanced Course in Embedded Systems"],
  "Tools": ["Git", "Azure DevOps", "Jenkins", "Jira", "Agile", "IBM Work Scheduler"],
};

// Colors for the 3D data scene in the hero.
export const scene = { accent: "#2dd4bf" };

// 3D Avatar appearance and scene colors
export const avatar = {
  name: profile.name,
  headline: profile.headline,
  image: "",
  skin: "#c6865a",
  shirt: "#2dd4bf",
  hair: "#2b211b",
  accent: "#2dd4bf",
};