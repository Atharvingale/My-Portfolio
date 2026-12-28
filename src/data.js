export const github = "https://github.com/Atharvingale";
export const projects = [
  {
    title: "Nexora",
    formerName: "Inspira Grid",
    status: "In development",
    area: "Full stack",
    intro: "Find project teammates by the skills your team needs.",
    problem:
      "Students know what they want to build, but finding classmates with complementary skills takes time.",
    architecture:
      "A Next.js frontend talks to an Express API. Firebase Auth handles sign-in and Firestore stores the data.",
    work: "I built the skill matching endpoints and sign-in flow, packaged the app with Docker and deployed the original version across EC2 and Vercel.",
    stack:
      "Next.js · TypeScript · Node.js · Express · Firebase · Docker · AWS EC2",
    repo: "Inspira-Grid",
  },
  {
    title: "GuardianAI",
    area: "Applied ML",
    intro: "Trace a suspicious login back to the signals that flagged it.",
    problem:
      "A list of unusual logins gives analysts little context for deciding which alert to investigate first.",
    architecture:
      "A random forest scores synthetic access logs. SHAP explains the predictions in a Streamlit dashboard.",
    work: "I built behavioral features, trained the classifier and grouped related alerts into incidents for review. This is a simulation using synthetic data.",
    stack: "Python · Pandas · Scikit-learn · SHAP · Streamlit · Plotly",
    repo: "GuardianAI",
  },
  {
    title: "BlueCarbon",
    area: "Full stack",
    intro: "Calculate carbon estimates and manage credits by user role.",
    problem:
      "People working on a carbon project need a consistent calculation method and different levels of access.",
    architecture:
      "A React interface and Node.js backend use Supabase for data storage, with carbon estimates based on IPCC methods.",
    work: "I implemented the carbon calculations and role-based access controls, then put together a data demonstration.",
    stack: "React · Node.js · Supabase · RBAC",
    repo: "Carbon-Credits",
  },
  {
    title: "Mock exam portal",
    area: "Hackathon",
    intro:
      "Practice for computer-based exams and find study resources in one place.",
    problem:
      "At Reckon 6.0, our team had a day to build a working study and test portal.",
    architecture:
      "React provides the exam interface, with Node.js, Express and Firestore behind it.",
    work: "I led a team of three at JIET Jodhpur. Together we built the mock tests and resource library in 24 hours.",
    stack: "React · Node.js · Express · Firestore",
  },
];
