import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { Checkbox } from "./Checkbox";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Checkbox did not render.");
  }
  return element as HTMLElement;
}

test("a named checkbox can be focused and has no axe violations", async () => {
  const box = mount(<Checkbox aria-label="Member" />) as HTMLButtonElement;
  expect(box.tagName).toBe("BUTTON");
  expect(box.getAttribute("role")).toBe("checkbox");
  expect(box.getAttribute("aria-label")).toBe("Member");
  expect(box.getAttribute("aria-checked")).toBe("false");
  expect(box.className).toContain("focus-visible:ring-ring");
  box.focus();
  expect(document.activeElement).toBe(box);
  await expectNoA11yViolations(box.outerHTML);
});

test("a checkbox with no accessible name is reported", async () => {
  mount(<Checkbox />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("space checks a named checkbox", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<Checkbox aria-label="Member" />);
  });
  const box = host.querySelector("button");
  if (!box) {
    throw new Error("Checkbox did not render.");
  }
  box.focus();
  flushSync(() => {
    box.dispatchEvent(
      new KeyboardEvent("keydown", { key: " ", bubbles: true }),
    );
    box.dispatchEvent(new KeyboardEvent("keyup", { key: " ", bubbles: true }));
  });
  expect(box.getAttribute("aria-checked")).toBe("true");
  expect(box.querySelector("svg")).toBeTruthy();
});

test("a disabled checkbox stays disabled and is not focused", async () => {
  const box = mount(
    <Checkbox aria-label="Member" disabled />,
  ) as HTMLButtonElement;
  expect(box.disabled).toBe(true);
  box.focus();
  expect(document.activeElement).not.toBe(box);
  await expectNoA11yViolations(box.outerHTML);
});
