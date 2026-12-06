import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { SearchField } from "./SearchField";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Search field did not render.");
  }
  return element as HTMLElement;
}

test("a labeled search can be focused and has no axe violations", async () => {
  const form = mount(
    <SearchField id="chapter-search" label="Search" submitLabel="Search" />,
  );
  const input = form.querySelector("input");
  const button = form.querySelector("button");
  expect(form.tagName).toBe("SEARCH");
  expect(input?.getAttribute("aria-label")).toBeNull();
  expect(input?.labels?.[0]?.textContent).toBe("Search");
  expect(input?.labels?.[0]?.closest(".sr-only")).not.toBeNull();
  expect(button?.textContent).toBe("Search");
  expect(input?.className).toContain("focus-visible:ring-ring");
  expect(button?.className).toContain("focus-visible:ring-ring");
  input?.focus();
  expect(document.activeElement).toBe(input);
  await expectNoA11yViolations(form.outerHTML);
});

test("submit reports the query", () => {
  const queries: string[] = [];
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <SearchField
        id="chapter-search"
        label="Search"
        submitLabel="Search"
        onSearch={(query) => {
          queries.push(query);
        }}
      />,
    );
  });
  const input = host.querySelector("input");
  const form = host.querySelector("form");
  if (!input || !form) {
    throw new Error("Search field did not render.");
  }
  input.value = "Madrid";
  flushSync(() => {
    form.requestSubmit();
  });
  expect(queries).toEqual(["Madrid"]);
});

test("a submit control with no name is reported", async () => {
  mount(<SearchField id="chapter-search" label="Search" submitLabel="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("a disabled search stays disabled and is not focused", async () => {
  const form = mount(
    <SearchField
      id="chapter-search"
      label="Search"
      submitLabel="Search"
      disabled
    />,
  );
  const input = form.querySelector("input") as HTMLInputElement;
  const button = form.querySelector("button") as HTMLButtonElement;
  expect(input.disabled).toBe(true);
  expect(button.disabled).toBe(true);
  input.focus();
  expect(document.activeElement).not.toBe(input);
  await expectNoA11yViolations(form.outerHTML);
});
