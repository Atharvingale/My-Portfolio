export const PROFILE = {
  socials: {
    x: "https://x.com/_atharva_ingale",
    youtube: "https://youtube.com/@OneBadClue",
    github: "https://github.com/Atharvingale",
    linkedin: "https://www.linkedin.com/in/atharva-ingale2005/",
    leetcode: "https://leetcode.com/u/atharva_ingale/",
  },
};

export const projects = [
  {
    id: "nexora",
    name: "Nexora",
    field: "Full stack",
    status: "In development",
    line: "Helping students find teammates by skill.",
    question: "Who can fill the gap on a project team?",
    story:
      "A student with an idea for an app might need someone who knows databases. I built a matching flow around the skills people can bring to a team.",
    build:
      "I built REST endpoints with Node.js and Express behind a Next.js interface. Firebase Auth handles sign-in, while Firestore stores the profile data used for matching.",
    result:
      "I deployed the original version, Inspira Grid, on Vercel and AWS EC2 using Docker. The renamed app is in private staging.",
    tools: ["Next.js", "TypeScript", "Express", "Firebase", "Docker", "EC2"],
    repo: "Inspira-Grid",
  },
  {
    id: "guardianai",
    name: "GuardianAI",
    field: "Applied ML",
    status: "Simulation",
    line: "Showing analysts why a login looks unusual.",
    question: "What made this login stand out?",
    story:
      "A risk score alone leaves an analyst guessing. I wanted to show which behaviors triggered an alert and whether other alerts belonged to the same incident.",
    build:
      "I derived behavioral features from synthetic access logs and trained a class-balanced random forest. I used SHAP to explain individual predictions in a Streamlit dashboard.",
    result:
      "An analyst can prioritize alerts, review related incidents and record feedback. The examples use simulated data, so performance on real traffic is still unknown.",
    tools: ["Python", "Pandas", "Scikit-learn", "SHAP", "Streamlit", "Plotly"],
    repo: "GuardianAI",
  },
  {
    id: "bluecarbon",
    name: "BlueCarbon",
    field: "Climate tech",
    status: "Prototype",
    line: "Connecting carbon estimates to credit management.",
    question: "Who can act on a carbon estimate?",
    story:
      "A carbon project needs a consistent way to estimate stored carbon and clear rules about who can manage the resulting credits.",
    build:
      "I implemented calculations based on IPCC methods and added role-based permissions. A React interface connects to a Node.js backend with Supabase for storage.",
    result:
      "I demonstrated the credit management workflow with live data for the Smart India Hackathon project.",
    tools: ["React", "Node.js", "Supabase", "RBAC"],
    repo: "Carbon-Credits",
  },
];
export const skills = [
  ["Languages", "JavaScript, TypeScript, C++, Python, SQL"],
  ["Web", "React, Next.js, HTML, CSS, Tailwind, Node.js, Express, REST APIs"],
  [
    "Data & security",
    "MySQL, Supabase, Firestore, Firebase Auth, RBAC, Scikit-learn",
  ],
  ["Delivery", "Git, GitHub, Docker, AWS EC2, Vercel, CI/CD"],
];
