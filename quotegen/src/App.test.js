import { act } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

let host;
let root;
let properties;

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  properties = Object.fromEntries(
    ["share", "clipboard"].map(name => [name, Object.getOwnPropertyDescriptor(navigator, name)])
  );
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  act(() => root.render(<App />));
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
  for (const [name, descriptor] of Object.entries(properties)) {
    if (descriptor) Object.defineProperty(navigator, name, descriptor);
    else delete navigator[name];
  }
  jest.useRealTimers();
  jest.restoreAllMocks();
  delete globalThis.IS_REACT_ACT_ENVIRONMENT;
});

function browserFeature(name, value) {
  Object.defineProperty(navigator, name, { configurable: true, value });
}

function button(label) {
  return host.querySelector('button[aria-label="' + label + '"]');
}

test("shows a different quote and disables the button while it changes", () => {
  jest.useFakeTimers();
  jest.spyOn(Math, "random").mockReturnValue(0.03);
  const initial = host.querySelector("blockquote").textContent;
  const generate = button("Generate new quote");
  act(() => generate.click());
  expect(generate.disabled).toBe(true);
  act(() => jest.advanceTimersByTime(300));
  expect(host.querySelector("blockquote").textContent).not.toBe(initial);
  expect(generate.disabled).toBe(false);
});

test("the session heart counter increments", () => {
  act(() => button("Favorite").click());
  act(() => button("Favorite").click());
  expect(button("Favorite").textContent).toContain("2");
});

test("reports clipboard success only after the write resolves", async () => {
  let finish;
  browserFeature("share", undefined);
  const writeText = jest.fn(() => new Promise(resolve => { finish = resolve; }));
  browserFeature("clipboard", { writeText });
  await act(async () => button("Share").click());
  expect(writeText.mock.calls[0][0]).toContain(host.querySelector("blockquote").textContent);
  expect(host.querySelector('[role="status"]').textContent).toBe("");
  await act(async () => finish());
  expect(host.querySelector('[role="status"]').textContent).toMatch(/copied/i);
});

test("native share cancellation leaves the quote on screen without copying", async () => {
  const writeText = jest.fn();
  browserFeature("clipboard", { writeText });
  browserFeature("share", jest.fn().mockRejectedValue(new DOMException("Canceled", "AbortError")));
  await act(async () => button("Share").click());
  expect(writeText).not.toHaveBeenCalled();
  expect(host.querySelector('[role="status"]').textContent).toBe("");
});

test("a failed native share falls back to copying and reports failure if copying fails", async () => {
  const writeText = jest.fn().mockRejectedValue(new Error("Permission denied"));
  browserFeature("clipboard", { writeText });
  browserFeature("share", jest.fn().mockRejectedValue(new Error("Share unavailable")));
  await act(async () => button("Share").click());
  expect(writeText).toHaveBeenCalledTimes(1);
  expect(host.querySelector('[role="status"]').textContent).toMatch(/could not copy/i);
});
