import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { Input } from "../input";
import { Label } from "./Label";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Label did not render.");
  }
  return element as HTMLElement;
}

test("a label names its field, stays out of the tab order, and has no axe violations", async () => {
  const root = mount(
    <div>
      <Label htmlFor="email">Email</Label>
      <Input id="email" />
    </div>,
  );
  const label = root.querySelector("label");
  const field = root.querySelector("input");
  if (!label || !field) {
    throw new Error("Label did not render a field.");
  }
  expect(label.textContent).toBe("Email");
  expect(label.getAttribute("for")).toBe("email");
  expect(label.className).toContain("text-foreground");
  label.focus();
  expect(document.activeElement).not.toBe(label);
  field.focus();
  expect(document.activeElement).toBe(field);
  await expectNoA11yViolations(root.outerHTML);
});

test("an empty label leaves the field unnamed", async () => {
  mount(
    <div>
      <Label htmlFor="email" />
      <Input id="email" />
    </div>,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("label");
});

test("a disabled field named by its label stays out of the tab order", async () => {
  const root = mount(
    <div>
      <Input id="email" className="peer" disabled />
      <Label htmlFor="email">Email</Label>
    </div>,
  );
  const label = root.querySelector("label");
  const field = root.querySelector("input") as HTMLInputElement | null;
  if (!label || !field) {
    throw new Error("Label did not render a field.");
  }
  expect(field.disabled).toBe(true);
  expect(label.className).toContain("peer-disabled:opacity-50");
  expect(label.textContent).toBe("Email");
  field.focus();
  expect(document.activeElement).not.toBe(field);
  await expectNoA11yViolations(root.outerHTML);
});
