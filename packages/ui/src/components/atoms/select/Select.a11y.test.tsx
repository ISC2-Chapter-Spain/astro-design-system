import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./Select";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Select did not render.");
  }
  return element as HTMLElement;
}

test("a named trigger is a combobox, can be focused, and has no axe violations", async () => {
  const trigger = mount(
    <Select>
      <SelectTrigger aria-label="Chapter">
        <SelectValue placeholder="Chapter" />
      </SelectTrigger>
    </Select>,
  );
  expect(trigger.tagName).toBe("BUTTON");
  expect(trigger.getAttribute("role")).toBe("combobox");
  expect(trigger.getAttribute("aria-label")).toBe("Chapter");
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(trigger.className).toContain("focus-visible:ring-ring");
  trigger.focus();
  expect(document.activeElement).toBe(trigger);
  await expectNoA11yViolations(trigger.outerHTML);
});

test("a trigger with no accessible name is reported", async () => {
  mount(
    <Select>
      <SelectTrigger />
    </Select>,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("opening the list exposes named options and closes on escape", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <Select>
        <SelectTrigger id="chapter" aria-label="Chapter">
          <SelectValue placeholder="Chapter" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="events">Events</SelectItem>
          <SelectItem value="about">About</SelectItem>
        </SelectContent>
      </Select>,
    );
  });
  const trigger = host.querySelector("button");
  if (!trigger) {
    throw new Error("Select did not render a trigger.");
  }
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
  expect(list).toBeTruthy();
  expect(list?.textContent).toContain("Events");
  expect(list?.textContent).toContain("About");
  expect(list?.querySelectorAll("[role='option']").length).toBe(2);
  const openHtml = `${trigger.outerHTML}${list?.outerHTML ?? ""}`;
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("[role='listbox']")).toBeNull();
  element.hasPointerCapture = original.hasPointerCapture;
  element.setPointerCapture = original.setPointerCapture;
  element.releasePointerCapture = original.releasePointerCapture;
  element.scrollIntoView = original.scrollIntoView;
  await expectNoA11yViolations(openHtml);
});

test("a disabled trigger stays disabled and is not focused", async () => {
  const trigger = mount(
    <Select>
      <SelectTrigger aria-label="Chapter" disabled>
        <SelectValue placeholder="Chapter" />
      </SelectTrigger>
    </Select>,
  ) as HTMLButtonElement;
  expect(trigger.disabled).toBe(true);
  trigger.focus();
  expect(document.activeElement).not.toBe(trigger);
  await expectNoA11yViolations(trigger.outerHTML);
});
