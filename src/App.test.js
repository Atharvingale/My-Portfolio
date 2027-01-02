import { act } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

jest.mock("./components/Contact", () => () => null);
jest.mock("./components/Activity", () => () => null);

let host, root, previousScroll, previousFrame;

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  previousScroll = HTMLElement.prototype.scrollIntoView;
  HTMLElement.prototype.scrollIntoView = jest.fn();
  previousFrame = window.requestAnimationFrame;
  window.requestAnimationFrame = (callback) => callback();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
  window.history.replaceState(null, "", "#");
  HTMLElement.prototype.scrollIntoView = previousScroll;
  window.requestAnimationFrame = previousFrame;
  delete global.IS_REACT_ACT_ENVIRONMENT;
});

test.each(["#peerhinge", "#nexora"])(
  "opens PeerHinge through %s and retains working public source",
  (hash) => {
    window.history.replaceState(null, "", hash);
    act(() => root.render(<App />));
    const study = host.querySelector("#peerhinge");
    expect(window.location.hash).toBe("#peerhinge");
    expect(study.querySelector("details").open).toBe(true);
    expect(study.textContent).toContain("PeerHinge");
    expect(study.textContent).not.toMatch(/Nexora|Inspira Grid/);
    expect(
      host
        .querySelector('[aria-label$="Read PeerHinge case study"]')
        .getAttribute("href"),
    ).toBe("#peerhinge");
    const source = [...study.querySelectorAll("a")].find((a) =>
      a.textContent.includes("View earlier public source"),
    );
    expect(source.getAttribute("href")).toBe(
      "https://github.com/Atharvingale/Inspira-Grid",
    );
    const lab = study.querySelector('[aria-label="PeerHinge · Review access"]');
    const applicant = [...lab.querySelectorAll("button")].find(
      (b) => b.textContent === "Applicant",
    );
    act(() => applicant.click());
    expect(lab.querySelector("output").textContent).toContain("403");
    const python = [...host.querySelectorAll(".filters button")].find(
      (b) => b.textContent === "Python",
    );
    act(() => python.click());
    expect(study.hidden).toBe(true);
    expect(window.location.hash).toBe("#projects");
  },
);

test("project selector routes to the corresponding simulation", () => {
  act(() => root.render(<App />));
  const selectors = host.querySelectorAll(".selector button");
  expect(selectors).toHaveLength(4);
  selectors.forEach((button) => {
    act(() => button.click());
    const link = host.querySelector(".loom a");
    expect(host.querySelector(link.hash + " h3").textContent).toBe(
      button.textContent,
    );
    expect(button.getAttribute("aria-pressed")).toBe("true");
  });
  const failure = host.querySelector("#meetnexus input");
  act(() => failure.click());
  expect(host.querySelector("#meetnexus output").textContent).toContain(
    "Summary skipped",
  );
  act(() => failure.click());
  expect(host.querySelector("#meetnexus output").textContent).toContain(
    "configured model",
  );
});

test("résumé previews and download use the same Drive file", () => {
  act(() => root.render(<App />));
  const id = "1ouKnDKWBbM7-ZJWx1aQWk-A7AJru1ah1";
  const viewer = `https://drive.google.com/file/d/${id}/view?usp=sharing`;
  expect(host.querySelector("nav .outline").href).toBe(viewer);
  expect(host.querySelector("#about .actions .textlink").href).toBe(viewer);
  expect(host.querySelector("#about .actions .primary").href).toBe(
    `https://drive.google.com/uc?export=download&id=${id}`,
  );
});
