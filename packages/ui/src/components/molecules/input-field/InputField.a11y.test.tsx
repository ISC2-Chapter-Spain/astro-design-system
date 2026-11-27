import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { InputField } from "./InputField";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Input field did not render.");
  }
  return element as HTMLElement;
}

test("a labeled field can be focused and has no axe violations", async () => {
  const field = mount(
    <InputField
      id="name"
      label="Name"
      hint="As it appears on the certificate."
    />,
  );
  const input = field.querySelector("input");
  const hint = field.querySelector("#name-hint");
  expect(input?.labels?.[0]?.textContent).toBe("Name");
  expect(input?.getAttribute("aria-describedby")).toBe("name-hint");
  expect(hint?.textContent).toBe("As it appears on the certificate.");
  expect(input?.className).toContain("focus-visible:ring-ring");
  input?.focus();
  expect(document.activeElement).toBe(input);
  await expectNoA11yViolations(field.outerHTML);
});

test("an error keeps the field named and has no axe violations", async () => {
  const field = mount(
    <InputField id="name" label="Name" error="The name is required." />,
  );
  const input = field.querySelector("input");
  const error = field.querySelector("#name-error");
  expect(input?.getAttribute("aria-invalid")).toBe("true");
  expect(input?.getAttribute("aria-describedby")).toBe("name-error");
  expect(error?.textContent).toBe("The name is required.");
  input?.focus();
  expect(document.activeElement).toBe(input);
  await expectNoA11yViolations(field.outerHTML);
});

test("typing reports the value", () => {
  const values: string[] = [];
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <InputField
        id="name"
        label="Name"
        onValueChange={(value) => {
          values.push(value);
        }}
      />,
    );
  });
  const input = host.querySelector("input");
  if (!input) {
    throw new Error("Input field did not render.");
  }
  const setter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value",
  )?.set;
  setter?.call(input, "Ana");
  flushSync(() => {
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  expect(values).toEqual(["Ana"]);
  root.unmount();
});

test("a field with no label is reported", async () => {
  mount(<InputField id="name" label="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("label");
});

test("a disabled field stays disabled and is not focused", async () => {
  const field = mount(<InputField id="name" label="Name" disabled />);
  const input = field.querySelector("input") as HTMLInputElement;
  expect(input.disabled).toBe(true);
  input.focus();
  expect(document.activeElement).not.toBe(input);
  await expectNoA11yViolations(field.outerHTML);
});
