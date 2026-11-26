import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { Badge } from "./Badge";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Badge did not render.");
  }
  return element as HTMLElement;
}

test("a named badge is text, not a control, and has no axe violations", async () => {
  const badge = mount(<Badge>New</Badge>);
  expect(badge.tagName).toBe("SPAN");
  expect(badge.textContent).toBe("New");
  expect(badge.getAttribute("role")).toBeNull();
  expect(badge.className).toContain("focus-visible:ring-ring");
  badge.focus();
  expect(document.activeElement).not.toBe(badge);
  await expectNoA11yViolations(document.body.innerHTML);
});

test("an empty badge is not a named control", async () => {
  const badge = mount(<Badge />);
  expect(badge.tagName).toBe("SPAN");
  expect(badge.textContent).toBe("");
  await expectNoA11yViolations(badge.outerHTML);
});

test("asChild keeps the link role, name, and focus", async () => {
  const link = mount(
    <Badge asChild>
      <a href="/docs">Docs</a>
    </Badge>,
  );
  expect(link.tagName).toBe("A");
  expect(link.textContent).toBe("Docs");
  expect(link.getAttribute("href")).toBe("/docs");
  link.focus();
  expect(document.activeElement).toBe(link);
  await expectNoA11yViolations(link.outerHTML);
});

test("an asChild link with no accessible name is reported", async () => {
  mount(
    <Badge asChild>
      {/* biome-ignore lint/a11y/useAnchorContent: this empty anchor is the link-name failure */}
      <a href="/docs" />
    </Badge>,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
