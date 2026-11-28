import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { TextareaField } from "./TextareaField";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Textarea field did not render.");
  }
  return element as HTMLElement;
}

test("a labeled field can be focused and has no axe violations", async () => {
  const field = mount(
    <TextareaField
      id="message"
      label="Message"
      hint="Tell us how we can help."
    />,
  );
  const textarea = field.querySelector("textarea");
  const hint = field.querySelector("#message-hint");
  expect(textarea?.labels?.[0]?.textContent).toBe("Message");
  expect(textarea?.getAttribute("aria-describedby")).toBe("message-hint");
  expect(hint?.textContent).toBe("Tell us how we can help.");
  expect(textarea?.className).toContain("focus-visible:ring-ring");
  textarea?.focus();
  expect(document.activeElement).toBe(textarea);
  await expectNoA11yViolations(field.outerHTML);
});

test("an error keeps the field named and has no axe violations", async () => {
  const field = mount(
    <TextareaField
      id="message"
      label="Message"
      error="The message is required."
    />,
  );
  const textarea = field.querySelector("textarea");
  const error = field.querySelector("#message-error");
  expect(textarea?.getAttribute("aria-invalid")).toBe("true");
  expect(textarea?.getAttribute("aria-describedby")).toBe("message-error");
  expect(error?.textContent).toBe("The message is required.");
  textarea?.focus();
  expect(document.activeElement).toBe(textarea);
  await expectNoA11yViolations(field.outerHTML);
});

test("typing reports the value", () => {
  const values: string[] = [];
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <TextareaField
        id="message"
        label="Message"
        onValueChange={(value) => {
          values.push(value);
        }}
      />,
    );
  });
  const textarea = host.querySelector("textarea");
  if (!textarea) {
    throw new Error("Textarea field did not render.");
  }
  const setter = Object.getOwnPropertyDescriptor(
    window.HTMLTextAreaElement.prototype,
    "value",
  )?.set;
  setter?.call(textarea, "Hello");
  flushSync(() => {
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  });
  expect(values).toEqual(["Hello"]);
  root.unmount();
});

test("a field with no label is reported", async () => {
  mount(<TextareaField id="message" label="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("label");
});

test("a disabled field stays disabled and is not focused", async () => {
  const field = mount(<TextareaField id="message" label="Message" disabled />);
  const textarea = field.querySelector("textarea") as HTMLTextAreaElement;
  expect(textarea.disabled).toBe(true);
  textarea.focus();
  expect(document.activeElement).not.toBe(textarea);
  await expectNoA11yViolations(field.outerHTML);
});
