import React, { useState, useEffect } from "react";
import { github } from "./data";

const key = "public-pushes-v1";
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
              e.type === "PushEvent" &&
              e.public &&
              e.actor.login === "Atharvingale",
          )
          .slice(0, 4)
          .map((e) => ({ name: e.repo.name, date: e.created_at }));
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
  return (
    <section>
      <h2>Public GitHub pushes</h2>
      <p role="status">
        {failed ? "Feed unavailable. " : ""}
        {data
          ? (failed ? "Cached " : "Checked ") +
            new Date(data.time).toLocaleString()
          : !failed
            ? "Checking GitHub…"
            : ""}
      </p>
      {data?.rows.map(({ name, date }, i) => (
        <a
          className="row push"
          href={"https://github.com" + "/" + name}
          key={i}
        >
          {name} ↗{" "}
          <time dateTime={date}>{new Date(date).toLocaleString()}</time>
        </a>
      ))}
      {data && !data.rows.length && (
        <p>No pushes in the latest public events.</p>
      )}
      <a href={github}>See profile on GitHub ↗</a>
    </section>
  );
}
