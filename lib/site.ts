// Personal details shown on the site and given to the chatbot.

export const site = {
  name: "Sakthi",
  fullName: "Sakthi Narayan V",
  handle: "sakthi",
  role: "AI & Backend Engineer",
  tagline:
    "Computer science student at VIT Vellore and former AI intern at Hexaware. I build AI that shows its sources and backends that stay correct under load.",
  education: "B.Tech in Computer Science and Engineering, Vellore Institute of Technology (VIT), Vellore, 2023–2027",
  location: "",
  email: "sakthinarayanvinodhkannan@gmail.com",
  phone: "+91 8148868038",
  github: "https://github.com/SakthiQ",
  githubUser: "SakthiQ",
  linkedin: "https://www.linkedin.com/in/sakthinarayan-v",
  resume: "/Sakthi_Narayan_V_Resume.pdf", // file lives in public/
  url: process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "Java", "TypeScript", "JavaScript", "Go", "SQL", "C", "Solidity", "Dart"] },
  { group: "Backend", items: ["FastAPI", "Spring Boot", "Spring Data JPA", "Node.js", "REST APIs", "SQLAlchemy", "Pydantic", "JWT / RBAC"] },
  {
    group: "AI / ML",
    items: ["RAG", "LLMs", "AI Agents", "LangChain", "LangGraph", "LangFuse", "Evals", "Ollama", "Llama 3", "NLP", "PyTorch", "OpenCV", "Hugging Face", "Prompt-injection defense"],
  },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "ChromaDB", "FAISS", "SQLGlot"] },
  { group: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "Streamlit", "Flutter"] },
  { group: "Cloud & DevOps", items: ["Docker", "AWS", "Oracle Cloud (OCI)", "GitHub Actions", "Azure Blob", "GCS", "Prometheus", "Git"] },
];

// Work, certification, leadership and education only, newest first. Projects have their own section.
export const timeline: { when: string; title: string; detail: string }[] = [
  {
    when: "May – Jul 2026",
    title: "AI Intern · Hexaware Technologies",
    detail:
      "Built 4+ AI agents in Oracle Fusion Cloud AI Agent Studio for two supply-chain domains, Inventory Management and Procurement. The agents combine business context, structured data and enterprise APIs, and I used prompt engineering to improve how they find information and automate tasks.",
  },
  {
    when: "2025",
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    detail: "Oracle's professional certification in generative AI: large language models, retrieval-augmented generation and building AI applications on OCI.",
  },
  {
    when: "Jun 2025",
    title: "SAP Intern · Wheels India Limited",
    detail: "Learned how SAP ERP runs day-to-day enterprise operations: process requirements, data flows and how systems interact across business functions.",
  },
  {
    when: "During B.Tech",
    title: "Marketing Executive · VIT E-Cell",
    detail: "Point of contact for the club's LinkedIn outreach. Grew its Instagram by 1,500+ followers and helped bring students to E-Summit, which drew 3,500+ participants.",
  },
  {
    when: "2023 – 2027",
    title: "B.Tech, Computer Science and Engineering · VIT Vellore",
    detail:
      "Vellore Institute of Technology. Core coursework: data structures and algorithms, OOP, DBMS, operating systems, computer networks, software engineering, AI/ML and NLP.",
  },
];

export const sections = [
  { id: "featured", label: "Work" },
  { id: "projects", label: "All projects" },
  { id: "about", label: "About" },
  { id: "timeline", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export const isTodo = (v: string) => !v || v.startsWith("TODO");
