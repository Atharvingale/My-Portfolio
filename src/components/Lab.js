import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Lock,
  Users,
  GitBranch,
  Trees,
  Video,
  AudioLines,
  FileText,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "../data";

function Review() {
  const [owner, setOwner] = useState(true);
  const [pending, setPending] = useState(true);
  const allowed = owner && pending;
  return (
    <>
      <div className="choices">
        {["Owner", "Applicant"].map((role, i) => (
          <button
            key={role}
            aria-pressed={owner === (i === 0)}
            onClick={() => setOwner(!i)}
          >
            {role}
          </button>
        ))}
      </div>
      <label className="switch">
        <input
          type="checkbox"
          checked={!pending}
          onChange={() => setPending(!pending)}
        />{" "}
        Already reviewed
      </label>
      <div className="flow" aria-hidden="true">
        <span className={pending ? "pass" : ""}>Pending?</span>→
        <span className={pending && owner ? "pass" : ""}>Owner?</span>→
        {allowed ? <Check /> : <Lock size={19} />}
      </div>
      <output>
        {!pending
          ? "400 · A decision already exists."
          : !owner
            ? "403 · Only the project owner can review."
            : "Allowed · Accept or reject this application."}
      </output>
    </>
  );
}

const times = [0, 20, 65, 125, 205];
export function groupAlerts(minutes, windowSize) {
  let group = 1;
  return minutes.map((t, i) => {
    if (i && t - minutes[i - 1] > windowSize) group++;
    return group;
  });
}
function Incidents() {
  const [gap, setGap] = useState(60);
  const groups = groupAlerts(times, gap);
  return (
    <>
      <label>
        Maximum gap · {gap} min
        <input
          type="range"
          min="10"
          max="90"
          step="5"
          value={gap}
          onChange={(e) => setGap(Number(e.target.value))}
        />
      </label>
      <div className="trail">
        {times.map((t, i) => (
          <div key={t}>
            <span className={"group g" + groups[i]}>{groups[i]}</span>
            <span>
              {String(9 + Math.floor(t / 60)).padStart(2, "0")}:
              {String(t % 60).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
      <output>
        {groups.at(-1)} {groups.at(-1) === 1 ? "incident" : "incidents"} ·
        Alerts for one account stay together until the gap between consecutive
        alerts exceeds {gap} minutes.
      </output>
    </>
  );
}

function Biomass() {
  const [mass, setMass] = useState(40);
  const [fraction, setFraction] = useState(45);
  const carbon = (mass * fraction) / 100;
  return (
    <>
      <label>
        Aboveground biomass · {mass} Mg/ha
        <input
          type="range"
          min="5"
          max="100"
          step="5"
          value={mass}
          onChange={(e) => setMass(Number(e.target.value))}
        />
      </label>
      <label>
        Carbon fraction · {fraction}%
        <input
          type="range"
          min="30"
          max="60"
          value={fraction}
          onChange={(e) => setFraction(Number(e.target.value))}
        />
      </label>
      <div className="meter">
        <div style={{ width: (mass * fraction) / 60 + "%" }} />
      </div>
      <output>
        {carbon.toFixed(2)} Mg C/ha × 3.67 ={" "}
        <b>{(carbon * 3.67).toFixed(2)} Mg CO₂e/ha</b>. This is one component of
        the estimate, before other carbon pools and emissions.
      </output>
    </>
  );
}
const stages = [
  [
    Video,
    "Call",
    "Clerk identifies the participant. Next.js obtains a Stream token for the video session.",
    "main/providers/StreamClientProvider.tsx",
  ],
  [
    AudioLines,
    "Recording",
    "Supabase holds meeting records. The post-meeting pipeline needs a meeting ID and a recording URL.",
    "main/lib/agents/pipeline.ts",
  ],
  [
    FileText,
    "Transcript",
    "The optional local FastAPI service starts a background job. Faster-whisper produces timed segments for review.",
    "main/sidecar/main.py",
  ],
  [
    Sparkles,
    "Summary",
    "Once transcript segments exist, the summary task passes them to the configured model. If transcription fails, this step is skipped.",
    "main/lib/agents/pipeline.ts",
  ],
];
function Meeting() {
  const [stage, choose] = useState(0);
  const [failed, setFailed] = useState(false);
  return (
    <>
      <div className={failed ? "pipeline failed" : "pipeline"}>
        {stages.map(([Icon, title], i) => (
          <button
            key={title}
            aria-pressed={stage === i}
            onClick={() => choose(i)}
          >
            <Icon size={23} />
            {title}
          </button>
        ))}
      </div>
      <label className="switch">
        <input
          type="checkbox"
          checked={failed}
          onChange={(e) => {
            setFailed(e.target.checked);
            choose(3);
          }}
        />
        Simulate a failed transcription
      </label>
      <output>
        {failed && stage >= 2
          ? stage === 2
            ? "Transcription failed. No timed segments were saved in this example."
            : "Summary skipped. Without a transcript there is no text to send to the model."
          : stages[stage][2]}
      </output>
      <a
        className="stepcode"
        href={PROFILE.socials.github + "/MeetNexus/blob/" + stages[stage][3]}
      >
        Inspect {stages[stage][1].toLowerCase()} code <ArrowUpRight size={14} />
      </a>
    </>
  );
}
const labs = {
  meetnexus: [Video, "Trace a meeting", Meeting, "main/lib/agents/pipeline.ts"],
  peerhinge: [
    Users,
    "PeerHinge · Review access",
    Review,
    "v9-nextjs/server/routes/applications.js",
  ],
  guardianai: [
    GitBranch,
    "Group sample alerts",
    Incidents,
    "main/src/correlation.py",
  ],
  bluecarbon: [
    Trees,
    "Convert biomass",
    Biomass,
    "v2/src/utils/carbonCreditCalculator.js",
  ],
};
export default function Lab({ project }) {
  if (!labs[project.id]) return null;
  const [Icon, title, Demo, path] = labs[project.id];
  return (
    <section className="lab" aria-label={title}>
      <div className="labhead">
        <Icon size={19} />
        {title}
      </div>
      <Demo />
      <div className="meta">
        Local simulation
        <a href={PROFILE.socials.github + "/" + project.repo + "/blob/" + path}>
          See logic <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
