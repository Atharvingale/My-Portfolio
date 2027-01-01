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
    id: "peerhinge",
    name: "PeerHinge",
    field: "Full stack",
    status: "In development",
    line: "Helping students find teammates by skill.",
    question: "Who can fill the gap on a project team?",
    story:
      "A student with an idea for an app might need someone who knows databases. I built a matching flow around the skills people can bring to a team.",
    build:
      "For the original version, I built Express APIs behind a Next.js interface. Firebase Auth handled sign-in and Firestore stored profiles. I deployed that version on Vercel and AWS EC2 with Docker.",
    result:
      "PeerHinge is in private staging with a Supabase-only backend. The public source and review example here describe its earlier version.",
    tools: ["Next.js", "TypeScript", "Supabase"],
    repo: "Inspira-Grid",
    sourceLabel: "View earlier public source",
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
  {
    id: "meetnexus",
    name: "MeetNexus",
    field: "Video conferencing",
    status: "Prototype",
    line: "Turning a meeting recording into a transcript and summary.",
    question: "What happens after the call ends?",
    story:
      "You missed a meeting and need the decisions, but the only thing you have is a recording. MeetNexus connects the call to a workflow for reviewing it later.",
    build:
      "The Next.js app uses Clerk for identity and Stream for video calls. Supabase stores meeting records. With the optional local FastAPI service configured, faster-whisper can turn recorded audio into timed transcript segments.",
    result:
      "This is a configurable prototype. Summaries need a configured model and a transcript. The pipeline stops on a failed step so dependent tasks don’t run with missing input.",
    tools: [
      "Next.js",
      "TypeScript",
      "Clerk",
      "Stream",
      "Supabase",
      "Python",
      "FastAPI",
      "faster-whisper",
    ],
    repo: "MeetNexus",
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
