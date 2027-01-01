import { act } from "react";
import { createRoot } from "react-dom/client";

jest.mock("../firebase", () => ({ send: jest.fn() }));

// Select the configured path locally, with no external network calls.
process.env.REACT_APP_FIREBASE_API_KEY = "test";
process.env.REACT_APP_FIREBASE_PROJECT_ID = "test";
const Contact = require("./Contact").default;
const { send } = require("../firebase");

let host, root;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  act(() => root.render(<Contact />));
});
afterEach(() => {
  act(() => root.unmount());
  host.remove();
  delete global.IS_REACT_ACT_ENVIRONMENT;
});

async function submit(message) {
  const data = { name: "Visitor", email: "test@example.org", message };
  for (const [field, value] of Object.entries(data)) {
    const input = host.querySelector('[name="' + field + '"]');
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), "value").set;
    act(() => {
      setter.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  await act(async () => {
    host.querySelector("form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
}

test("rejects whitespace without transmitting", async () => {
  await submit("   ");
  expect(send).not.toHaveBeenCalled();
  expect(host.textContent).toContain("fill in all");
});
test("clears the form only after successful delivery", async () => {
  send.mockResolvedValueOnce({});
  await submit(" Hello ");
  expect(send).toHaveBeenCalledWith({ name: "Visitor", email: "test@example.org", message: "Hello", source: "portfolio" });
  expect(host.querySelector("textarea").value).toBe("");
  expect(host.textContent).toContain("received");
});
test("preserves the draft on failure", async () => {
  send.mockRejectedValueOnce(new Error("offline"));
  await submit("Keep this");
  expect(host.querySelector("textarea").value).toBe("Keep this");
  expect(host.textContent).toContain("Sending failed");
});
