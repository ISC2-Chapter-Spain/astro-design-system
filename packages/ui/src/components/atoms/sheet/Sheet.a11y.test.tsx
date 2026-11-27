import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "./Sheet";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Sheet did not render.");
  }
  return element as HTMLElement;
}

test("a named trigger is a dialog button, can be focused, and has no axe violations", async () => {
  const trigger = mount(
    <Sheet>
      <SheetTrigger>Menu</SheetTrigger>
    </Sheet>,
  );
  expect(trigger.tagName).toBe("BUTTON");
  expect(trigger.textContent).toBe("Menu");
  expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(trigger.className).toContain("focus-visible:ring-ring");
  trigger.focus();
  expect(document.activeElement).toBe(trigger);
  await expectNoA11yViolations(trigger.outerHTML);
});

test("a trigger with no accessible name is reported", async () => {
  mount(
    <Sheet>
      <SheetTrigger />
    </Sheet>,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("opening the sheet exposes a named dialog and escape closes it", async () => {
  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T) {
    if (child.parentNode !== this) {
      return child;
    }
    return removeChild.call(this, child) as T;
  };
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <Sheet>
        <SheetTrigger>Menu</SheetTrigger>
        <SheetContent>
          <SheetTitle>Chapter</SheetTitle>
          <SheetDescription>Madrid</SheetDescription>
        </SheetContent>
      </Sheet>,
    );
  });
  const trigger = host.querySelector("button");
  if (!trigger) {
    throw new Error("Sheet did not render a trigger.");
  }
  flushSync(() => {
    trigger.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
  const dialog = document.querySelector("[role='dialog']");
  expect(dialog?.textContent).toContain("Chapter");
  expect(dialog?.textContent).toContain("Madrid");
  const close = dialog?.querySelector("button");
  expect(close?.textContent).toBe("Close");
  await expectNoA11yViolations(dialog?.outerHTML ?? "");
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("[role='dialog']")).toBeNull();
  Node.prototype.removeChild = removeChild;
});
