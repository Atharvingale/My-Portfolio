// Static resume data — extracted from Atharva Ingale's resume PDF
export const PROFILE = {
  name: "ATHARVA INGALE",
  handle: "atharva.ingale",
  role: "FULL-STACK DEVELOPER",
  subrole: "CLOUD SECURITY ENTHUSIAST",
  location: "PUNE, IN",
  coordinates: "18.5204° N, 73.8567° E",
  summary:
    "At AISSMS Institute of Information Technology in Pune, I’m studying computer science engineering and building web apps. I’m looking for software engineering internships and graduate roles in Pune or remote across India.",
  resumeUrl: "/resume.html",
  socials: {
    x: "https://x.com/_atharva_ingale",
    youtube: "https://youtube.com/@OneBadClue",
    github: "https://github.com/Atharvingale",
    linkedin: "https://www.linkedin.com/in/atharva-ingale2005/",
    leetcode: "https://leetcode.com/u/atharva_ingale/",
  },
};

export const SKILLS = [
  {
    label: "LANGUAGES",
    id: "lang",
    items: ["JavaScript", "TypeScript", "Python", "C++", "SQL"],
  },
  {
    label: "FRONTEND",
    id: "front",
    items: ["React.js", "Next.js", "Tailwind CSS", "HTML / CSS"],
  },
  {
    label: "BACKEND",
    id: "back",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    label: "DATABASES",
    id: "db",
    items: ["MySQL", "Supabase", "Firebase Firestore"],
  },
  {
    label: "CLOUD & DEVOPS",
    id: "cloud",
    items: ["AWS EC2", "Docker", "Vercel", "CI/CD", "Git / GitHub"],
  },
  {
    label: "SECURITY",
    id: "sec",
    items: ["Google Cybersecurity Cert.", "RBAC"],
  },
];

export const PROJECTS = [
  {
    id: "inspira-grid",
    codename: "PROJ_01",
    name: "NEXORA",
    tagline: "Student Collaboration Platform · Formerly Inspira Grid",
    date: "JAN 2025",
    status: "IN DEVELOPMENT",
    tech: ["Next.js", "TypeScript", "Docker", "Node.js", "Express.js", "Firebase Auth", "Firestore", "Vercel"],
    highlights: [
      "Designed and deployed a student collaboration platform with 10–15 REST API endpoints for skill-based team matching.",
      "Implemented Firebase Auth and Firestore for secure authentication and real-time data sync.",
      "I deployed the original version on Vercel and AWS EC2 with Docker. Nexora is now in private staging.",
    ],
    liveUrl: null,
    repoUrl: "https://github.com/Atharvingale/Inspira-Grid",
  },
  {
    id: "bluecarbon",
    codename: "PROJ_02",
    name: "BLUECARBON",
    tagline: "Carbon Credit Management Platform",
    date: "JUL 2025",
    status: "PROTOTYPE",
    tech: ["React 19", "Node.js", "Express", "Supabase"],
    highlights: [
      "Built a full-stack platform for issuing and managing carbon credits.",
      "Implemented carbon estimates based on IPCC methods and demonstrated the platform with live data.",
      "Integrated Supabase for real-time data persistence and role-based access control across the app.",
    ],
    liveUrl: null,
    repoUrl: "https://github.com/Atharvingale/Carbon-Credits",
  },
  {
    id: "guardianai",
    codename: "PROJ_03",
    name: "GUARDIANAI",
    tagline: "Behavioral anomaly detection",
    date: "JUL 2026",
    status: "SIMULATION",
    tech: ["Python", "Pandas", "Scikit-learn", "SHAP", "Streamlit"],
    highlights: [
      "Trained a random forest on synthetic security logs to flag unusual access patterns.",
      "Built a dashboard that groups alerts into incidents and shows which signals influenced each prediction.",
    ],
    repoUrl: "https://github.com/Atharvingale/GuardianAI",
  },
];

export const EXPERIENCE = [
  {
    id: "reckon-6",
    role: "TEAM LEAD",
    org: "Reckon 6.0 Hackathon · JIET Jodhpur",
    date: "MARCH 2025",
    highlights: [
      "Led a 3-member team to build a CBT exam platform (mock exams + resource hub) in 24 hours.",
      "Architected a real-time Firebase backend; received positive mentor feedback on concept and execution.",
      "Delivered a working prototype — placed in the top 100 out of 1000+ teams.",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Tech · Computer Science Engineering",
  institution: "AISSMS Institute of Information Technology, Pune",
  window: "AUG 2023 — AUG 2027",
  cgpa: "7.98 / 10",
  coursework: ["Data Structures", "Operating Systems", "DBMS", "Computer Networks"],
};

export const PUBLICATIONS = [
  {
    title:
      "A Unified Edge-AI and IoT Framework for Driver Monitoring and Accident Risk Prediction",
    venue: "TQCEBT 2026 · Scopus-indexed",
    date: "APRIL 2026",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Google Cybersecurity Certificate",
    detail: "9-course professional program — Completed",
  },
  {
    title: "150+ DSA Problems on LeetCode",
    detail: "C++ · Arrays, Trees, Graphs, DP",
  },
  {
    title: "Top 100 / 1000+ Teams · Reckon 6.0",
    detail: "24-hour Hackathon, JIET Jodhpur",
  },
];

export const BOOT_LINES = [
  "[  OK  ] Initializing quantum core ..............",
  "[  OK  ] Mounting /dev/portfolio ................",
  "[  OK  ] Loading module: react.dom.hydration ....",
  "[  OK  ] Handshake with satellite ARRAY-07 ......",
  "[  OK  ] Decrypting identity: ATHARVA.INGALE ....",
  "[  OK  ] Skill matrix synced (LANG/CLOUD/SEC) ...",
  "[  OK  ] Booting UI subsystem: chakra_petch v1 ..",
  "> READY.",
];
