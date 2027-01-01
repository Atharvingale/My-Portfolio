import { projects } from "../data";
import { memo, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

// Orbit coordinates are shared by the focus indicator and HTML controls.
const stations = [
  [120, 164],
  [521, 95],
  [548, 359],
  [164, 421],
];
const Sky = memo(function Sky() {
  return (
    <svg className="sky" aria-hidden="true" viewBox="0 0 680 540">
      <defs>
        <linearGradient id="pathLight">
          <stop stopColor="#5779ce" />
          <stop offset=".5" stopColor="#e5faff" />
          <stop offset="1" stopColor="#9468ff" />
        </linearGradient>
        <radialGradient id="rock">
          <stop stopColor="#92e5ff" />
          <stop offset="1" stopColor="#4a5ca6" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#799cda">
        <circle cx="340" cy="270" r="237" strokeDasharray="1 7" opacity=".85" />
        <circle
          cx="340"
          cy="270"
          r="211"
          strokeDasharray="50 120 210 40"
          opacity=".52"
        />
        <ellipse
          cx="340"
          cy="270"
          rx="337"
          ry="118"
          transform="rotate(-22 340 270)"
          opacity=".78"
        />
        <ellipse
          cx="340"
          cy="270"
          rx="293"
          ry="152"
          transform="rotate(27 340 270)"
          strokeDasharray="3 5"
          opacity=".72"
        />
        {Array.from({ length: 60 }, (_, i) => (
          <path
            key={i}
            d={i % 5 === 0 ? "M340 25v14" : "M340 25v5"}
            transform={`rotate(${i * 6} 340 270)`}
            opacity=".6"
          />
        ))}
      </g>
      <circle cx="578" cy="228" r="5" fill="url(#rock)" />
      <circle cx="216" cy="65" r="3" fill="white" />
    </svg>
  );
});
function Target({ index }) {
  const [x, y] = stations[index];
  return (
    <svg className="target" viewBox="0 0 680 540" aria-hidden="true">
      <g fill="none">
        <path
          d="M28 393 A337 118 -22 0 0 652 147"
          stroke="url(#pathLight)"
          opacity=".86"
          strokeWidth="1.4"
        />
        <path
          d="M78 139 A293 152 27 0 0 602 401"
          stroke="#89abed"
          opacity=".5"
          strokeDasharray="4 6"
        />
        <g
          key={index}
          className="lock"
          stroke="var(--signal)"
          transform={`translate(${x} ${y})`}
        >
          <circle r="22" strokeDasharray="22 12" strokeWidth="2" />
          <circle r="11" fill="#080c21" />
          <circle r="4" fill="var(--signal)" />
          <path d="M-33 0H-17M17 0H33M0-33V-17M0 17V33" />
        </g>
      </g>
    </svg>
  );
}

export default function Orbit() {
  const [index, select] = useState(0);
  const current = projects[index];
  const move = (step) =>
    select((i) => (i + step + projects.length) % projects.length);
  return (
    <figure className="orbit" id="map" aria-label="Project orbits">
      <div className="space" data-active={index}>
        <Sky />
        <img
          className="planet"
          src="/orbit.webp"
          alt=""
          width="1280"
          height="1280"
        />
        <Target index={index} />

        {projects.map((p, i) => (
          <a
            key={p.id}
            className={"pin pin" + i}
            style={{
              left: stations[i][0] / 6.8 + "%",
              top: stations[i][1] / 5.4 + "%",
            }}
            href={"#" + p.id}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") select(i);
            }}
            onFocus={() => select(i)}
            onClick={() => select(i)}
            aria-label={"Read " + p.name + " case study"}
            aria-current={index === i ? "true" : undefined}
            onKeyDown={(e) => {
              if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
              e.preventDefault();
              const next =
                (i + (e.key === "ArrowLeft" ? -1 : 1) + projects.length) %
                projects.length;
              e.currentTarget.parentElement
                .querySelectorAll(".pin")
                [next].focus();
            }}
          >
            <span>0{i + 1}</span>
            {p.name}
            <ArrowUpRight size={15} />
          </a>
        ))}
      </div>
      <figcaption className="navigator">
        <div className="dial" aria-hidden="true">
          <span>Project orbit</span>
          <div>
            {projects.map((p, i) => (
              <b key={p.id} className={i === index ? "lit" : ""} />
            ))}
          </div>
        </div>
        <div className="controls">
          <button onClick={() => move(-1)} aria-label="Previous project">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => move(1)} aria-label="Next project">
            <ChevronRight size={20} />
          </button>
        </div>
        <a
          href={"#" + current.id}
          className="preview"
          aria-live="polite"
          aria-atomic="true"
        >
          <div key={current.id}>
            <span>
              0{index + 1} / 0{projects.length} · {current.name}
            </span>
            <strong>{current.question}</strong>
          </div>
          <ArrowUpRight size={22} />
        </a>
      </figcaption>
    </figure>
  );
}
