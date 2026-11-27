import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { Textarea } from "./Textarea";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Textarea did not render.");
  }
  return element as HTMLElement;
}

test("a named field has a role, a name, and no axe violations", async () => {
  const field = mount(<Textarea aria-label="Note" />) as HTMLTextAreaElement;
  expect(field.tagName).toBe("TEXTAREA");
  expect(field.getAttribute("aria-label")).toBe("Note");
  expect(field.getAttribute("role")).toBeNull();
  expect(field.className).toContain("focus-visible:ring-ring");
  field.focus();
  expect(document.activeElement).toBe(field);
  await expectNoA11yViolations(field.outerHTML);
});

test("a field with no accessible name is reported", async () => {
  mount(<Textarea />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("label");
});

test("a disabled field stays disabled and is not focused", async () => {
  const field = mount(
    <Textarea aria-label="Note" disabled />,
  ) as HTMLTextAreaElement;
  expect(field.disabled).toBe(true);
  field.focus();
  expect(document.activeElement).not.toBe(field);
  await expectNoA11yViolations(field.outerHTML);
});

test("an invalid field keeps its name and can be focused", async () => {
  const field = mount(
    <Textarea aria-label="Note" aria-invalid defaultValue="Too short." />,
  ) as HTMLTextAreaElement;
  expect(field.getAttribute("aria-invalid")).toBe("true");
  expect(field.className).toContain("aria-invalid:border-destructive");
  field.focus();
  expect(document.activeElement).toBe(field);
  await expectNoA11yViolations(field.outerHTML);
});
