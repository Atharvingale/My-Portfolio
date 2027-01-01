import { projects } from "../data";
import { memo, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

// Perspective ridgelines, drawn back to front. Each silhouette masks the one behind it.
const peak = (x, center, spread) => Math.exp(-(((x - center) / spread) ** 2));
const ridges = Array.from({ length: 67 }, (_, i) => {
  const t = i / 66;
  let d = "";
  for (let x = 0; x <= 640; x += 4) {
    const h =
      132 * peak(x, 375 + 130 * t, 85 + 75 * t) * peak(t, 0.16, 0.34) +
      100 * peak(x, 170 - 140 * t, 90) * peak(t, 0.42, 0.24) +
      110 * peak(x, 550 - 80 * t, 120) * peak(t, 0.67, 0.25);
    const y =
      222 +
      245 * t -
      h +
      24 * Math.sin(x / 69 + 6 * t) +
      9 * Math.sin(x / 28 - 3 * t) +
      4 * Math.sin(x / 11 + t * 9) +
      2 * Math.cos(x / 5 + t * 8);
    d += (x ? "L" : "M") + x + " " + y.toFixed(1);
  }
  return d + "V540H0Z";
});

const Landscape = memo(function Landscape() {
  return (
    <svg viewBox="0 0 640 500" aria-hidden="true">
      <defs>
        <pattern
          id="survey"
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path d="M64 0H0V64" stroke="#96baad" opacity=".22" fill="none" />
        </pattern>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#ffcf8a" />
          <stop offset="1" stopColor="#ff784c" />
        </linearGradient>
      </defs>
      <rect width="640" height="500" fill="url(#survey)" />
      <g fill="#ffdaaa">
        {[
          [52, 125],
          [113, 58],
          [466, 42],
          [521, 192],
          [561, 123],
          [444, 151],
          [158, 107],
          [343, 30],
          [87, 170],
        ].map(([x, y]) => (
          <path key={x} d={`M${x} ${y - 5}l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z`} />
        ))}
      </g>
      <circle cx="273" cy="151" r="100" fill="url(#sun)" />
      <circle
        cx="273"
        cy="151"
        r="114"
        stroke="#ffbb77"
        strokeDasharray="1 5"
        fill="none"
      />
      {ridges.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="#102e2b"
          stroke={i % 6 === 0 ? "#c2e4c9" : "#70aea1"}
          strokeWidth={i % 6 === 0 ? 1.55 : 0.95}
        />
      ))}
      <path
        className="route"
        d="M98 248Q240 220 405 86Q610 127 490 310Q412 419 190 385"
        fill="none"
        stroke="#ffe1ab"
        strokeWidth="2"
        strokeDasharray="4 6"
      />
    </svg>
  );
});

export default function Atlas() {
  const [index, select] = useState(0);
  const current = projects[index];
  const move = (step) =>
    select((i) => (i + step + projects.length) % projects.length);
  return (
    <figure className="atlas" id="map" aria-label="Interactive project map">
      <div className="terrain" data-active={index}>
        <Landscape />
        {projects.map((p, i) => (
          <a
            key={p.id}
            className={"pin pin" + i}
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
