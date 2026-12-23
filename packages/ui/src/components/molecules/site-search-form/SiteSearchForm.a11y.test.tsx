import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { SiteSearchForm } from "./SiteSearchForm";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = "";
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return host;
}

test("the empty search form has named controls and no axe violations", async () => {
  document.body.innerHTML = renderToStaticMarkup(<SiteSearchForm />);
  const input = document.querySelector("input");
  const submit = document.querySelector('button[type="submit"]');
  expect(input?.getAttribute("aria-label")).toBe("Search ISC2...");
  expect(submit?.getAttribute("aria-label")).toBe("Search");
  expect(submit?.hasAttribute("disabled")).toBe(true);
  await expectNoA11yViolations(document.body.innerHTML);
});

test("the query state adds a named clear button with no axe violations", async () => {
  const host = mount(<SiteSearchForm defaultValue="ISC2" />);
  expect(
    host.querySelector('button[aria-label="Clear search query"]'),
  ).not.toBeNull();
  expect(
    host.querySelector('button[type="submit"]')?.hasAttribute("disabled"),
  ).toBe(false);
  await expectNoA11yViolations(host.innerHTML);
});

test("the focused input state has no axe violations", async () => {
  const host = mount(<SiteSearchForm defaultValue="ISC2" />);
  const input = host.querySelector<HTMLInputElement>('input[type="text"]');
  if (!input) {
    throw new Error("The search input did not render.");
  }
  input.focus();
  expect(document.activeElement).toBe(input);
  await expectNoA11yViolations(host.innerHTML);
});
