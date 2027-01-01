import { useEffect } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Plus,
  Download,
  ArrowUp,
  MountainSnow,
} from "lucide-react";
import Atlas from "./components/Atlas";
import Contact from "./components/Contact";
import Activity from "./components/Activity";
import { PROFILE, projects, skills } from "./data";

function Work() {
  useEffect(() => {
    function follow() {
      const id = window.location.hash.slice(1);
      if (!projects.some((p) => p.id === id)) return;
      const study = document.getElementById(id);
      study.open = true;
      study.querySelector("summary").focus({ preventScroll: true });
      study.scrollIntoView();
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  return (
    <section id="projects" className="wrap block">
      <div className="kicker">01 / Project index</div>
      <div className="heading">
        <h2>Selected work</h2>
        <span>Open a project for the technical story.</span>
      </div>
      {projects.map((p, i) => (
        <details
          key={p.id}
          id={p.id}
          onToggle={(e) => {
            if (!e.currentTarget.open && window.location.hash === "#" + p.id)
              window.history.replaceState(null, "", "#projects");
          }}
        >
          <summary>
            <span className="num">0{i + 1}</span>
            <span className="name">{p.name}</span>
            <span className="deck">
              {p.line}
              <small>
                {p.field} · {p.status}
              </small>
            </span>
            <span className="expand">
              <Plus />
            </span>
          </summary>
          <div className="case">
            <div>
              <h3>{p.question}</h3>
              <p>{p.story}</p>
              <a
                className="textlink"
                href={PROFILE.socials.github + "/" + p.repo}
              >
                View {p.name} source <ArrowUpRight size={18} />
              </a>
            </div>
            <div>
              <h4>How I built it</h4>
              <p>{p.build}</p>
              <h4>Where it stands</h4>
              <p>{p.result}</p>
              <ul>
                {p.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </details>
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
            <MountainSnow size={34} /> <span>AI</span>
          </a>
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a className="outline" href="/resume.html">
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
            <p>
              Full-stack developer in Pune, India. I build web applications and
              explore how machine learning can help explain security alerts.
            </p>
            <div className="actions">
              <a href="#projects" className="primary">
                Explore work <ArrowDown size={19} />
              </a>
              <a className="textlink" href={PROFILE.socials.github}>
                GitHub <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <Atlas />
        </div>
      </header>
      <main>
        <Work />
        <div className="paper">
          <section id="about" className="wrap block">
            <div className="kicker">02 / Background</div>
            <div className="columns">
              <div>
                <h2>About me</h2>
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
                  <a className="primary" href="/Atharva-Ingale.pdf" download>
                    Download résumé <Download size={18} />
                  </a>
                  <a className="textlink" href="/resume.html">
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
