import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  ArrowUp,
  Network,
  ScanEye,
  Leaf,
  Video,
  Github,
  Linkedin,
} from "lucide-react";
import Lab from "./components/Lab";
import Loom from "./components/Loom";
import Contact from "./components/Contact";
import Activity from "./components/Activity";
import { PROFILE, projects, skills } from "./data";

const resumeId = "1ouKnDKWBbM7-ZJWx1aQWk-A7AJru1ah1";
const resumeView = `https://drive.google.com/file/d/${resumeId}/view?usp=sharing`;
const resumeDownload = `https://drive.google.com/uc?export=download&id=${resumeId}`;

const glyphs = [Network, ScanEye, Leaf, Video];
const filters = ["All", "Next.js", "Python", "Supabase"];
function matches(project, filter) {
  return filter === "All" || project.tools.includes(filter);
}
function Work() {
  const [filter, setFilter] = useState("All");
  useEffect(() => {
    function follow() {
      const hash = window.location.hash.slice(1);
      // Preserve existing case-study bookmarks when the product is renamed.
      const id = hash === "nexora" ? "peerhinge" : hash;
      if (hash !== id) window.history.replaceState(null, "", "#" + id);
      if (!projects.some((p) => p.id === id)) return;
      setFilter("All");
      const study = document.getElementById(id);
      study.querySelector("details").open = true;
      requestAnimationFrame(() => {
        study.focus({ preventScroll: true });
        study.scrollIntoView();
      });
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  return (
    <section id="projects" className="wrap block">
      <div className="kicker">01 / Working models</div>
      <div className="heading">
        <h2>Projects</h2>
        <span>Change the inputs and watch the decision change.</span>
      </div>
      <div
        className="filters"
        role="group"
        aria-label="Filter projects by technology"
      >
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => {
              setFilter(f);
              if (
                projects.some(
                  (p) => "#" + p.id === window.location.hash && !matches(p, f),
                )
              )
                window.history.replaceState(null, "", "#projects");
            }}
          >
            {f}
          </button>
        ))}
        <span role="status">
          {projects.filter((p) => matches(p, filter)).length} of{" "}
          {projects.length} projects
        </span>
      </div>
      {projects.map((p, i) => (
        <article
          key={p.id}
          id={p.id}
          hidden={!matches(p, filter)}
          tabIndex={-1}
        >
          <div className="case">
            <div>
              <span className="num">
                {glyphs.map((Glyph, n) =>
                  i === n ? <Glyph key={n} size={26} /> : null,
                )}{" "}
                0{i + 1}
              </span>
              <small>
                {p.field} · {p.status}
              </small>
              <h3>{p.name}</h3>
              <strong>{p.question}</strong>
              <p>{p.story}</p>
              <details>
                <summary>Build notes &amp; status</summary>
                <h4>How I built it</h4>
                <p>{p.build}</p>
                <h4>Where it stands</h4>
                <p>{p.result}</p>
              </details>
              <ul>
                {p.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a
                className="textlink"
                href={PROFILE.socials.github + "/" + p.repo}
              >
                {p.sourceLabel || `View ${p.name} source`}{" "}
                <ArrowUpRight size={18} />
              </a>
            </div>
            <div>
              <Lab project={p} />
              <div className="continue">
                <a href="#projects">All studies</a>
                <a href={"#" + projects[(i + 1) % projects.length].id}>
                  Next: {projects[(i + 1) % projects.length].name} →
                </a>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to work
      </a>
      <header id="hero">
        <nav className="wrap" aria-label="Main">
          <a href="#hero" className="brand" aria-label="Atharva Ingale, home">
            <img src="/mark.svg" alt="" width="44" height="42" />
            <span>Atharva Ingale</span>
          </a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a
            className="outline"
            href={resumeView}
            target="_blank"
            rel="noopener noreferrer"
          >
            Résumé <ArrowUpRight size={17} />
          </a>
        </nav>
        <div className="wrap hero">
          <div>
            <div className="kicker">
              <i /> Open to internships & graduate roles
            </div>
            <h1>
              Atharva
              <br />
              Ingale<span>.</span>
            </h1>
            <div className="role">
              Full-stack developer <span> / Pune, IN</span>
            </div>
            <p>
              I build software for student teams and investigate suspicious
              logins. Here you can try the rules behind my projects.
            </p>
            <div className="actions">
              <a href="#projects" className="primary">
                Try the models <ArrowDown size={19} />
              </a>
            </div>
            <div
              className="profile-links"
              role="group"
              aria-label="Social profiles"
            >
              <a href={PROFILE.socials.github}>
                <Github size={17} aria-hidden="true" /> GitHub
              </a>
              <a href={PROFILE.socials.linkedin}>
                <Linkedin size={17} aria-hidden="true" /> LinkedIn
              </a>
              <a href={PROFILE.socials.leetcode}>LeetCode</a>
              <a href={PROFILE.socials.youtube}>YouTube</a>
              <a href={PROFILE.socials.x} aria-label="X (Twitter)">
                X
              </a>
            </div>
          </div>
          <Loom />
        </div>
      </header>
      <main>
        <Work />
        <div className="paper">
          <section id="about" className="wrap block">
            <div className="kicker">02 / Background</div>
            <div className="columns">
              <div>
                <h2>Profile</h2>
                <p>
                  I’m studying computer science engineering at AISSMS Institute
                  of Information Technology in Pune. I’m drawn to the decisions
                  behind the interface, like how to match a student to a team or
                  decide who can edit a carbon record.
                </p>
                <p>
                  I’m looking for software engineering work in Pune or remote
                  across India.
                </p>
                <div className="actions">
                  <a className="primary" href={resumeDownload}>
                    Download résumé <Download size={18} />
                  </a>
                  <a className="textlink" href={resumeView}>
                    Read online
                  </a>
                </div>
              </div>
              <div className="timeline">
                <h4 id="education">2023 – 2027 · Expected graduation</h4>
                <h3>B.Tech, Computer Science Engineering</h3>
                <p>
                  CGPA 7.98/10 · Data structures, operating systems, DBMS and
                  computer networks.
                </p>
                <h4 id="experience">March 2025 · Reckon 6.0, JIET Jodhpur</h4>
                <h3>Hackathon team lead</h3>
                <p>
                  I led a three-person team through a 24-hour build. Our mock
                  exam and study portal placed in the top 100 of over 1,000
                  teams.
                </p>
                <h4>April 2026 · TQCEBT</h4>
                <p>
                  Research: A Unified Edge-AI and IoT Framework for Driver
                  Monitoring and Accident Risk Prediction.
                </p>
              </div>
            </div>
            <div className="columns lower">
              <div id="skills">
                <h3>Skills & training</h3>
                <div className="evidence">
                  {["Next.js", "Scikit-learn", "React", "FastAPI"].map(
                    (tech, i) => (
                      <a key={tech} href={"#" + projects[i].id}>
                        {tech} → {projects[i].name}
                      </a>
                    ),
                  )}
                </div>
                <dl>
                  {skills.map(([term, list]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{list}</dd>
                    </div>
                  ))}
                </dl>
                <p>
                  Google Cybersecurity Professional Certificate ·{" "}
                  <a href={PROFILE.socials.leetcode}>
                    150+ LeetCode problems in C++
                  </a>
                </p>
              </div>
              <Activity />
            </div>
          </section>
        </div>
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          Atharva Ingale · Pune, India
          <a href="#hero">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </footer>
    </>
  );
}
