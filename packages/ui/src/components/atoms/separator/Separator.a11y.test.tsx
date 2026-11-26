import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { Separator } from "./Separator";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Separator did not render.");
  }
  return element as HTMLElement;
}

test("a decorative separator is not a control and has no axe violations", async () => {
  const rule = mount(<Separator />);
  expect(rule.tagName).toBe("DIV");
  expect(rule.getAttribute("role")).toBe("none");
  expect(rule.getAttribute("aria-orientation")).toBeNull();
  rule.focus();
  expect(document.activeElement).not.toBe(rule);
  await expectNoA11yViolations(rule.outerHTML);
});

test("a semantic separator exposes its role and stays out of the tab order", async () => {
  const rule = mount(<Separator decorative={false} />);
  expect(rule.getAttribute("role")).toBe("separator");
  expect(rule.getAttribute("aria-orientation")).toBeNull();
  rule.focus();
  expect(document.activeElement).not.toBe(rule);
  await expectNoA11yViolations(rule.outerHTML);
});

test("a vertical semantic separator names its axis", async () => {
  const rule = mount(<Separator decorative={false} orientation="vertical" />);
  expect(rule.getAttribute("role")).toBe("separator");
  expect(rule.getAttribute("aria-orientation")).toBe("vertical");
  rule.focus();
  expect(document.activeElement).not.toBe(rule);
  await expectNoA11yViolations(rule.outerHTML);
});
