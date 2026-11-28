import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { CheckboxField } from "./CheckboxField";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Checkbox field did not render.");
  }
  return element as HTMLElement;
}

test("a labeled field can be focused and has no axe violations", async () => {
  const field = mount(
    <CheckboxField
      id="consent"
      label="I accept the code of conduct."
      hint="You can withdraw it at any time."
    />,
  );
  const box = field.querySelector("button");
  const hint = field.querySelector("#consent-hint");
  expect(box?.labels?.[0]?.textContent).toBe("I accept the code of conduct.");
  expect(box?.getAttribute("role")).toBe("checkbox");
  expect(box?.getAttribute("aria-describedby")).toBe("consent-hint");
  expect(hint?.textContent).toBe("You can withdraw it at any time.");
  expect(box?.className).toContain("focus-visible:ring-ring");
  box?.focus();
  expect(document.activeElement).toBe(box);
  await expectNoA11yViolations(field.outerHTML);
});

test("an error keeps the field named and has no axe violations", async () => {
  const field = mount(
    <CheckboxField
      id="consent"
      label="I accept the code of conduct."
      error="Consent is required."
    />,
  );
  const box = field.querySelector("button");
  const error = field.querySelector("#consent-error");
  expect(box?.getAttribute("aria-invalid")).toBe("true");
  expect(box?.getAttribute("aria-describedby")).toBe("consent-error");
  expect(error?.textContent).toBe("Consent is required.");
  box?.focus();
  expect(document.activeElement).toBe(box);
  await expectNoA11yViolations(field.outerHTML);
});

test("a click checks the box and a second click clears it", () => {
  const values: boolean[] = [];
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <CheckboxField
        id="consent"
        label="I accept the code of conduct."
        onCheckedChange={(checked) => {
          values.push(checked);
        }}
      />,
    );
  });
  const box = host.querySelector("button");
  if (!box) {
    throw new Error("Checkbox field did not render.");
  }
  flushSync(() => {
    box.click();
  });
  expect(box.getAttribute("aria-checked")).toBe("true");
  flushSync(() => {
    box.click();
  });
  expect(box.getAttribute("aria-checked")).toBe("false");
  expect(values).toEqual([true, false]);
  root.unmount();
});

test("a field with no label is reported", async () => {
  mount(<CheckboxField id="consent" label="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("a disabled field stays disabled and is not focused", async () => {
  const field = mount(
    <CheckboxField
      id="consent"
      label="I accept the code of conduct."
      disabled
    />,
  );
  const box = field.querySelector("button") as HTMLButtonElement;
  expect(box.disabled).toBe(true);
  box.focus();
  expect(document.activeElement).not.toBe(box);
  await expectNoA11yViolations(field.outerHTML);
});
