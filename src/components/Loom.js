import { useState } from "react";
import { projects } from "../data";

const prompts = [
  "Test review permissions",
  "Group suspicious logins",
  "Estimate stored carbon",
  "Follow a recording",
];
// A family of closed curves. Each strand rotates slightly around the same centre.
function Strand({ index, mode }) {
  const t = index / 88;
  const path = [];
  for (let j = 0; j <= 144; j++) {
    const a = (j * Math.PI) / 72;
    const r =
      148 +
      46 * Math.cos((mode + 2) * a + 3 * t) +
      29 * Math.sin(3 * a - 5 * t) +
      50 * t;
    path.push(
      (j ? "L" : "M") +
        (280 + r * Math.cos(a)).toFixed(1) +
        " " +
        (280 + r * Math.sin(a)).toFixed(1),
    );
  }
  return (
    <path
      d={path.join("")}
      stroke={`hsl(${253 + t * 125} 100% ${68 + 16 * t}%)`}
      transform={`rotate(${t * 37} 280 280)`}
    />
  );
}
export default function Loom() {
  const [mode, setMode] = useState(0);
  const project = projects[mode];
  return (
    <div className="loom">
      <svg
        viewBox="0 0 560 560"
        aria-hidden="true"
        fill="none"
        strokeWidth="1.45"
      >
        <g key={mode}>
          {Array.from({ length: 89 }, (_, index) => (
            <Strand key={index} index={index} mode={mode} />
          ))}
        </g>
      </svg>
      <div className="centre">
        <small>Study</small>0{mode + 1}
      </div>
      <div className="selector" role="group" aria-label="Choose a study">
        {projects.map((p, i) => (
          <button
            key={p.id}
            aria-pressed={i === mode}
            onClick={() => setMode(i)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <a
          href={"#" + project.id}
          aria-label={
            prompts[mode] + " ↓ · Read " + project.name + " case study"
          }
        >
          {prompts[mode]} ↓
        </a>
      </div>
    </div>
  );
}
