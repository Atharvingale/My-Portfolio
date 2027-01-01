import { projects } from "../data";
import { ArrowUpRight } from "lucide-react";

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

export default function Atlas() {
  return (
    <figure className="atlas">
      <div className="terrain">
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
            d="M98 248Q240 220 405 86Q610 127 516 315"
            fill="none"
            stroke="#ffe1ab"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
        </svg>
        {projects.map((p, i) => (
          <a
            className={"pin pin" + i}
            key={p.id}
            href={"#" + p.id}
            aria-label={"Read " + p.name + " case study"}
          >
            <span>0{i + 1}</span>
            {p.name}
            <ArrowUpRight size={15} />
          </a>
        ))}
      </div>
      <figcaption>
        Project map <span>Select a marker to explore</span>
      </figcaption>
    </figure>
  );
}
