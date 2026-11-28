import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { SelectField } from "./SelectField";

const formats = [
  { value: "presencial", label: "In person" },
  { value: "online", label: "Online" },
] as const;

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Select field did not render.");
  }
  return element as HTMLElement;
}

function stubPointer() {
  const element = HTMLElement.prototype;
  const original = {
    hasPointerCapture: element.hasPointerCapture,
    setPointerCapture: element.setPointerCapture,
    releasePointerCapture: element.releasePointerCapture,
    scrollIntoView: element.scrollIntoView,
  };
  element.hasPointerCapture = () => false;
  element.setPointerCapture = () => {};
  element.releasePointerCapture = () => {};
  element.scrollIntoView = () => {};
  return () => {
    element.hasPointerCapture = original.hasPointerCapture;
    element.setPointerCapture = original.setPointerCapture;
    element.releasePointerCapture = original.releasePointerCapture;
    element.scrollIntoView = original.scrollIntoView;
  };
}

test("a labeled field can be focused and has no axe violations", async () => {
  const field = mount(
    <SelectField
      id="format"
      label="Format"
      hint="Choose how you want to attend."
      options={formats}
    />,
  );
  const trigger = field.querySelector("button");
  const hint = field.querySelector("#format-hint");
  expect(trigger?.labels?.[0]?.textContent).toBe("Format");
  expect(trigger?.getAttribute("role")).toBe("combobox");
  expect(trigger?.getAttribute("aria-describedby")).toBe("format-hint");
  expect(hint?.textContent).toBe("Choose how you want to attend.");
  expect(trigger?.className).toContain("focus-visible:ring-ring");
  trigger?.focus();
  expect(document.activeElement).toBe(trigger);
  await expectNoA11yViolations(field.outerHTML);
});

test("an error keeps the field named and has no axe violations", async () => {
  const field = mount(
    <SelectField
      id="format"
      label="Format"
      error="The format is required."
      options={formats}
    />,
  );
  const trigger = field.querySelector("button");
  const error = field.querySelector("#format-error");
  expect(trigger?.getAttribute("aria-invalid")).toBe("true");
  expect(trigger?.getAttribute("aria-describedby")).toBe("format-error");
  expect(error?.textContent).toBe("The format is required.");
  trigger?.focus();
  expect(document.activeElement).toBe(trigger);
  await expectNoA11yViolations(field.outerHTML);
});

test("opening the list chooses a value and closes on escape", async () => {
  const values: string[] = [];
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const restorePointer = stubPointer();
  flushSync(() => {
    root.render(
      <SelectField
        id="format"
        label="Format"
        options={formats}
        onValueChange={(value) => {
          values.push(value);
        }}
      />,
    );
  });
  const trigger = host.querySelector("button");
  if (!trigger) {
    throw new Error("Select field did not render a trigger.");
  }
  flushSync(() => {
    trigger.dispatchEvent(
      new PointerEvent("pointerdown", {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        button: 0,
      }),
    );
    trigger.dispatchEvent(
      new PointerEvent("pointerup", {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        button: 0,
      }),
    );
    trigger.click();
  });
  const list = document.querySelector("[role='listbox']");
  expect(list?.textContent).toContain("In person");
  expect(list?.textContent).toContain("Online");
  const option = list?.querySelectorAll("[role='option']")[1];
  const field = host.querySelector("[data-slot='select-field']");
  const openHtml = `${field?.outerHTML ?? ""}${list?.outerHTML ?? ""}`;
  flushSync(() => {
    option?.dispatchEvent(
      new PointerEvent("pointerup", {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        button: 0,
      }),
    );
    option?.click();
  });
  expect(values).toEqual(["online"]);
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("[role='listbox']")).toBeNull();
  restorePointer();
  root.unmount();
  await expectNoA11yViolations(openHtml);
});

test("a field with no label is reported", async () => {
  mount(<SelectField id="format" label="" options={formats} />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("a disabled field stays disabled and is not focused", async () => {
  const field = mount(
    <SelectField id="format" label="Format" options={formats} disabled />,
  );
  const trigger = field.querySelector("button") as HTMLButtonElement;
  expect(trigger.disabled).toBe(true);
  trigger.focus();
  expect(document.activeElement).not.toBe(trigger);
  await expectNoA11yViolations(field.outerHTML);
});
