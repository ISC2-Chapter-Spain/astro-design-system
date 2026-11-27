import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { NavDropdown } from "./NavDropdown";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Nav dropdown did not render.");
  }
  return element as HTMLElement;
}

const events = {
  label: "Events",
  items: [
    { label: "Upcoming", href: "/events" },
    { label: "Archive", href: "/events/archive" },
  ],
};

test("a named trigger can be focused and has no axe violations", async () => {
  const dropdown = mount(<NavDropdown {...events} />);
  const trigger = dropdown.querySelector("button");
  expect(dropdown.querySelector("nav")).toBeTruthy();
  expect(trigger?.textContent).toContain("Events");
  expect(trigger?.getAttribute("aria-haspopup")).toBe("menu");
  expect(trigger?.getAttribute("aria-expanded")).toBe("false");
  expect(trigger?.className).toContain("focus-visible:ring-ring");
  trigger?.focus();
  expect(document.activeElement).toBe(trigger);
  await expectNoA11yViolations(dropdown.outerHTML);
});

test("arrow down focuses the first link and escape closes the menu", () => {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub;
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<NavDropdown {...events} />);
  });
  const trigger = host.querySelector("button");
  if (!trigger) {
    throw new Error("Nav dropdown did not render a trigger.");
  }
  flushSync(() => {
    trigger.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, cancelable: true }),
    );
  });
  const menu = document.querySelector("[role='menu']");
  const links = [...(menu?.querySelectorAll("a") ?? [])];
  expect(links.map((link) => link.textContent)).toEqual([
    "Upcoming",
    "Archive",
  ]);
  expect(links.map((link) => link.getAttribute("href"))).toEqual([
    "/events",
    "/events/archive",
  ]);
  expect(links.map((link) => link.getAttribute("role"))).toEqual([
    "menuitem",
    "menuitem",
  ]);
  flushSync(() => {
    menu?.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
    );
  });
  expect(document.activeElement).toBe(links[0]);
  flushSync(() => {
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  expect(document.querySelector("[role='menu']")).toBeNull();
  root.unmount();
});

test("a trigger with no name is reported", async () => {
  mount(<NavDropdown {...events} label="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("a link with no name is reported", async () => {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub;
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <NavDropdown label="Events" items={[{ label: "", href: "/events" }]} />,
    );
  });
  const trigger = host.querySelector("button");
  flushSync(() => {
    trigger?.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, cancelable: true }),
    );
  });
  const menu = document.querySelector("[role='menu']");
  const html = menu?.outerHTML ?? "";
  flushSync(() => {
    menu?.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
  });
  root.unmount();
  const violations = await axeViolations(html);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
