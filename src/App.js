import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Search,
  Network,
  Fingerprint,
  Leaf,
  BookOpen,
  X,
} from "lucide-react";
import { github, projects } from "./data";
import Activity from "./Activity";

const icons = [Network, Fingerprint, Leaf, BookOpen];
const skills = [
  ["Interface", "React, Next.js, TypeScript, Tailwind CSS"],
  ["Backend", "Node.js, Express, REST APIs, Firestore, MySQL, Supabase"],
  ["Cloud", "AWS EC2, Docker, Vercel, GitHub"],
  ["Data & ML", "Python, SQL, Pandas, Scikit-learn, SHAP"],
];

function Explorer() {
  const [query, search] = useState("");
  const [area, filter] = useState("All");
  const [item, select] = useState(projects[0]);
  const dialog = useRef(null);
  const matches = projects.filter(
    (p) =>
      (area === "All" || area === p.area) &&
      [p.title, p.formerName, p.intro, p.stack, p.area, p.architecture, p.work]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section id="work">
      <div className="row">
        <h2>Selected work</h2>
        <label>
          <Search size={18} />
          <input
            type="search"
            placeholder="Search projects or tools"
            aria-label="Search projects or tools"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className="filters">
        {["All", ...new Set(projects.map((p) => p.area))].map((a) => (
          <button key={a} aria-pressed={area === a} onClick={() => filter(a)}>
            {a}
          </button>
        ))}
        <small role="status">
          {matches.length} of {projects.length}
        </small>
      </div>
      <div className="grid">
        {matches.map((p) => {
          const i = projects.indexOf(p),
            Icon = icons[i];
          return (
            <button
              key={p.title}
              className={"card c" + i}
              aria-haspopup="dialog"
              onClick={() => {
                select(p);
                dialog.current.showModal();
              }}
            >
              <span className="row">
                <Icon size={35} />
                <ArrowUpRight />
              </span>
              <small>{p.area}{p.status && ` · ${p.status}`}</small>
              <strong>{p.title}</strong>
              <span>{p.intro}</span>
              <b>{p.stack.split(" · ").slice(0, 3).join("  /  ")}</b>
            </button>
          );
        })}
      </div>
      {!matches.length && (
        <p>
          No matching projects.{" "}
          <button
            onClick={() => {
              filter("All");
              search("");
            }}
          >
            Reset search and filters
          </button>
        </p>
      )}
      <dialog ref={dialog} aria-labelledby="study">
        <div className="row">
          <small>Case study</small>
          <button
            aria-label="Close case study"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        <h2 id="study">{item.title}</h2>
        {item.formerName && (
          <p>Formerly {item.formerName}. The renamed app is in development on a private staging site.</p>
        )}
        <h3>Problem</h3>
        {item.problem}
        <h3>Architecture</h3>
        {item.architecture}
        <h3>My contribution</h3>
        {item.work}
        <h3>Tools</h3>
        {item.stack}
        <div className="links">
          {item.repo && (
            <a href={github + "/" + item.repo}>Source on GitHub</a>
          )}
        </div>
      </dialog>
    </section>
  );
}

function Layers() {
  const [open, toggle] = useState(false);
  return (
    <button
      className="layers"
      aria-pressed={open}
      aria-label="Separate stack layers"
      onClick={() => toggle(!open)}
    >
      <svg viewBox="0 -5 360 340" aria-hidden="true">
        {["DATA", "API", "UI"].map((name, i) => (
          <g
            key={name}
            style={{
              transform:
                "translateY(" +
                (125 - i * 46 + (open ? (1 - i) * 36 : 0)) +
                "px)",
            }}
          >
            <path
              d="M40 81v16l140 70 140-70V81"
              fill="#101a56"
              stroke="#121941"
              strokeWidth="2"
            />
            <path
              d="M40 81l140-70 140 70-140 70Z"
              fill={["#94abff", "#fff", "#3155ff"][i]}
              stroke="#121941"
              strokeWidth="2"
            />
            <text
              x="180"
              y={i === 2 ? 91 : 115}
              textAnchor="middle"
              fill={i === 2 ? "white" : "#101a56"}
            >
              {open || i === 2 ? name : ""}
            </text>
          </g>
        ))}
      </svg>
      <small>{open ? "− Collapse" : "+ Explore"} stack</small>
    </button>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <header className="row">
        <a className="brand" href="#intro">
          AI<span>.</span>
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">Résumé</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section id="intro">
          <div>
            <small>Pune, India · B.Tech CSE ’27</small>
            <h1>
              Atharva
              <br />
              <em>Ingale.</em>
            </h1>
            <p>
              I’m a full-stack developer. I build web apps and the APIs behind
              them, and use machine learning to explore security data.
            </p>
            <div className="links">
              <a className="primary" href="#work">
                Explore work <ArrowDown size={18} />
              </a>
              <a href={github}>GitHub</a>
            </div>
          </div>
          <Layers />
        </section>
        <Explorer />
        <section id="about">
          <h2>Résumé</h2>
          <div className="bio">
            <div>
              <h3>Education</h3>B.Tech in Computer Science Engineering
              <br />
              AISSMS Institute of Information Technology, Pune
              <br />
              2023–2027 · Expected graduation in 2027
              <h3>Project experience</h3>I led a three-person team at Reckon
              6.0, built a student collaboration platform and trained a model to
              flag unusual login behavior.{" "}
              <a href="#work">Read the case studies</a>.
            </div>
            <div>
              {skills.map(([label, list]) => (
                <div key={label}>
                  <h3>{label}</h3>
                  {list}
                </div>
              ))}
            </div>
          </div>
        </section>
        <Activity />
      </main>
      <footer id="contact">
        <h2>Get in touch</h2>I'm looking for software engineering internships
        and graduate roles in Pune or remote across India.
        <div className="links">
          <a
            className="primary"
            href="https://www.linkedin.com/in/atharva-ingale2005/"
          >
            LinkedIn
          </a>
          <a href="https://x.com/_atharva_ingale">X</a>
          <a href="https://youtube.com/@OneBadClue">YouTube</a>
        </div>
      </footer>
    </>
  );
}
