import React, { useState, useEffect } from "react";
import { PROFILE } from "../data";

// Public events verified against the endpoint below. Never include private events.
const snapshot = {
  time: Date.parse("2026-12-28T07:09:40Z"),
  rows: [
    {
      name: "Opened PR · Atharvingale/My-Portfolio",
      date: "2026-12-28T07:08:10Z",
    },
    { name: "Pushed · Atharvingale/MeetNexus", date: "2026-11-27T18:51:26Z" },
  ],
};
const key = "public-activity-v2";
function cached() {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    if (
      Array.isArray(value?.rows) &&
      Number.isFinite(value.time) &&
      value.rows.every(
        (r) => typeof r.name === "string" && typeof r.date === "string",
      )
    )
      return value;
  } catch {}
  return null;
}
export default function Activity() {
  const [data, set] = useState(cached);
  const [failed, fail] = useState(false);
  useEffect(() => {
    if (data && Date.now() - data.time < 900000) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    fetch("https://api.github.com/users/Atharvingale/events/public", {
      signal: controller.signal,
    })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((events) => {
        const rows = events
          .filter(
            (e) =>
              (e.type === "PushEvent" ||
                (e.type === "PullRequestEvent" &&
                  e.payload?.action === "opened")) &&
              e.public &&
              e.actor.login === "Atharvingale",
          )
          .slice(0, 4)
          .map((e) => ({
            name:
              (e.type === "PushEvent" ? "Pushed · " : "Opened PR · ") +
              e.repo.name,
            date: e.created_at,
          }));
        const result = { time: Date.now(), rows };
        set(result);
        try {
          localStorage.setItem(key, JSON.stringify(result));
        } catch {}
      })
      .catch(() => fail(true))
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [data]);
  const visible = data || (failed ? snapshot : null);
  return (
    <section className="activity hud-card">
      <h3 className="cap">◇ GITHUB // PUBLIC ACTIVITY</h3>
      <p role="status">
        {failed ? "Feed unavailable. " : ""}
        {data
          ? (failed ? "Cached " : "Checked ") +
            new Date(data.time).toLocaleString()
          : failed
            ? "Snapshot updated " + new Date(snapshot.time).toLocaleString()
            : "Checking GitHub…"}
      </p>
      {visible?.rows.map(({ name, date }, i) => (
        <div className="hud-line" key={i}>
          {name}
          <time dateTime={date}>{new Date(date).toLocaleString()}</time>
        </div>
      ))}
      {data && !data.rows.length && (
        <p>No pushes or new pull requests in the latest public events.</p>
      )}
      <a href={PROFILE.socials.github}>See profile on GitHub</a>
    </section>
  );
}
