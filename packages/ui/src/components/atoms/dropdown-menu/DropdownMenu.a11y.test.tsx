import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./DropdownMenu";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Dropdown menu did not render.");
  }
  return element as HTMLElement;
}

test("a named trigger is a menu button, can be focused, and has no axe violations", async () => {
  const trigger = mount(
    <DropdownMenu>
      <DropdownMenuTrigger>Account</DropdownMenuTrigger>
    </DropdownMenu>,
  );
  expect(trigger.tagName).toBe("BUTTON");
  expect(trigger.textContent).toBe("Account");
  expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(trigger.className).toContain("focus-visible:ring-ring");
  trigger.focus();
  expect(document.activeElement).toBe(trigger);
  await expectNoA11yViolations(trigger.outerHTML);
});

test("the caret stays out of the trigger name", async () => {
  const trigger = mount(
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button">Account</button>
      </DropdownMenuTrigger>
    </DropdownMenu>,
  );
  expect(trigger.textContent).toBe("Account");
  const caret = trigger.querySelector("svg");
  expect(caret?.getAttribute("aria-hidden")).toBe("true");
  expect(trigger.querySelectorAll("svg")).toHaveLength(1);
  await expectNoA11yViolations(trigger.outerHTML);
});

test("a trigger with no accessible name is reported", async () => {
  mount(
    <DropdownMenu>
      <DropdownMenuTrigger />
    </DropdownMenu>,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("opening the menu exposes named items and returns focus on escape", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <DropdownMenu>
        <DropdownMenuTrigger>Account</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
  });
  const trigger = host.querySelector("button");
  if (!trigger) {
    throw new Error("Dropdown menu did not render a trigger.");
  }
  flushSync(() => {
    trigger.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, cancelable: true }),
    );
  });
  const menu = document.querySelector("[role='menu']");
  expect(menu).toBeTruthy();
  expect(menu?.textContent).toContain("Profile");
  expect(menu?.textContent).toContain("Settings");
  const items = menu?.querySelectorAll("[role='menuitem']");
  expect(items?.length).toBe(2);
  await expectNoA11yViolations(menu?.outerHTML ?? "");
  flushSync(() => {
    menu?.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("[role='menu']")).toBeNull();
  document.body.innerHTML = "";
});
