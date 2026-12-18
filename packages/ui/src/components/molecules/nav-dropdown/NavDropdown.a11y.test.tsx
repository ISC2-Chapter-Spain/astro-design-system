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

function mountLive(node: React.ReactNode) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return { host, root };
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
  expect(trigger?.textContent).toContain("Events");
  expect(trigger?.getAttribute("aria-haspopup")).toBe("menu");
  expect(trigger?.getAttribute("aria-expanded")).toBe("false");
  expect(trigger?.getAttribute("aria-controls")).toBeTruthy();
  expect(trigger?.className).toContain("focus-visible:ring-ring");
  trigger?.focus();
  expect(document.activeElement).toBe(trigger);
  await expectNoA11yViolations(dropdown.outerHTML);
});

test("the open panel is named by its trigger and has no axe violations", async () => {
  const dropdown = mount(<NavDropdown {...events} defaultOpen />);
  const trigger = dropdown.querySelector("button");
  const menu = dropdown.querySelector("[role='menu']");
  expect(menu?.getAttribute("aria-labelledby")).toBe(trigger?.id);
  expect(menu?.getAttribute("id")).toBe(trigger?.getAttribute("aria-controls"));
  await expectNoA11yViolations(dropdown.outerHTML);
});

test("Escape closes the open panel and restores the trigger", () => {
  const { host, root } = mountLive(<NavDropdown {...events} />);
  const trigger = host.querySelector<HTMLButtonElement>("button");
  if (!trigger) {
    throw new Error("Nav dropdown did not render a trigger.");
  }
  trigger.focus();
  flushSync(() => {
    trigger.click();
  });
  const menu = host.querySelector("[role='menu']") as HTMLElement;
  expect(menu).toBeTruthy();
  flushSync(() => {
    menu.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true,
      }),
    );
  });
  expect(host.querySelector("[role='menu']")).toBeNull();
  expect(document.activeElement).toBe(trigger);
  root.unmount();
  host.remove();
});

test("a trigger with no name is reported", async () => {
  mount(<NavDropdown {...events} label="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("a link with no name is reported", async () => {
  const { host, root } = mountLive(
    <NavDropdown label="Events" items={[{ label: "", href: "/events" }]} />,
  );
  const trigger = host.querySelector<HTMLButtonElement>("button");
  flushSync(() => {
    trigger?.click();
  });
  const menu = host.querySelector("[role='menu']");
  const html = menu?.outerHTML ?? "";
  root.unmount();
  host.remove();
  const violations = await axeViolations(html);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});

const grouped = {
  label: "About Us",
  title: "About ISC2",
  columns: [
    {
      heading: "Our Association",
      items: [{ label: "Who We Are", href: "/about" }],
    },
    { items: [{ label: "Contact Us", href: "/contact-us" }] },
  ],
};

test("the open grouped panel is a named region with no axe violations", async () => {
  const dropdown = mount(<NavDropdown {...grouped} defaultOpen />);
  const trigger = dropdown.querySelector("button");
  expect(trigger?.getAttribute("aria-haspopup")).toBeNull();
  const panel = dropdown.querySelector("[data-variant='mega']");
  expect(panel?.tagName).toBe("SECTION");
  expect(panel?.getAttribute("aria-labelledby")).toBe(trigger?.id);
  expect(panel?.getAttribute("id")).toBe(
    trigger?.getAttribute("aria-controls"),
  );
  await expectNoA11yViolations(dropdown.outerHTML);
});

test("a grouped column link with no name is reported", async () => {
  const dropdown = mount(
    <NavDropdown
      label="About Us"
      title="About ISC2"
      defaultOpen
      columns={[{ items: [{ label: "", href: "/about" }] }]}
    />,
  );
  const violations = await axeViolations(dropdown.outerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});
