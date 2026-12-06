import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Tabs did not render.");
  }
  return element as HTMLElement;
}

test("named tabs can be focused and have no axe violations", async () => {
  const root = mount(
    <Tabs defaultValue="events">
      <TabsList>
        <TabsTrigger value="events">Events</TabsTrigger>
        <TabsTrigger value="about">About</TabsTrigger>
      </TabsList>
      <TabsContent value="events">Next session</TabsContent>
    </Tabs>,
  );
  const selected = root.querySelector("[aria-selected='true']");
  expect(selected?.textContent).toBe("Events");
  expect(selected?.getAttribute("role")).toBe("tab");
  expect(selected?.className).toContain("focus-visible:ring-ring");
  (selected as HTMLElement).focus();
  expect(document.activeElement).toBe(selected);
  await expectNoA11yViolations(root.outerHTML);
});

test("a tab with no accessible name is reported", async () => {
  mount(
    <Tabs defaultValue="events">
      <TabsList>
        <TabsTrigger value="events" />
      </TabsList>
    </Tabs>,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("arrow right selects the next tab and shows its panel", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <Tabs defaultValue="events">
        <TabsList>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
        </TabsList>
        <TabsContent value="events">Next session</TabsContent>
        <TabsContent value="about">Madrid</TabsContent>
      </Tabs>,
    );
  });
  const events = host.querySelector("[aria-selected='true']");
  if (!events) {
    throw new Error("Tabs did not render a selected tab.");
  }
  vi.useFakeTimers();
  events.dispatchEvent(
    new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
  );
  flushSync(() => {
    vi.runAllTimers();
  });
  vi.useRealTimers();
  const about = [...host.querySelectorAll("[role='tab']")].find(
    (tab) => tab.textContent === "About",
  );
  expect(about?.getAttribute("aria-selected")).toBe("true");
  expect(host.textContent).toContain("Madrid");
  await expectNoA11yViolations(host.innerHTML);
  document.body.innerHTML = "";
});

test("a wrapped long label keeps its full name and stays focusable", async () => {
  const label = "Certification interest and chapter events";
  const root = mount(
    <Tabs defaultValue="long">
      <TabsList>
        <TabsTrigger value="long">{label}</TabsTrigger>
        <TabsTrigger value="about">About</TabsTrigger>
      </TabsList>
      <TabsContent value="long">Madrid</TabsContent>
    </Tabs>,
  );
  const selected = root.querySelector("[aria-selected='true']");
  expect(selected?.textContent).toBe(label);
  expect(selected?.className).toContain("min-w-0");
  expect(selected?.className).not.toContain("whitespace-nowrap");
  (selected as HTMLElement).focus();
  expect(document.activeElement).toBe(selected);
  await expectNoA11yViolations(root.outerHTML);
});
