import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { EventCategoryTabs } from "./EventCategoryTabs";
import type { EventCategoryTabsCategory } from "./types";

const categories: readonly EventCategoryTabsCategory<string>[] = [
  { id: "in-person", label: "In-Person Events", items: ["Madrid"] },
  { id: "virtual", label: "Virtual Events", items: ["Online"] },
  { id: "partner", label: "Partner Events", items: ["Barcelona"] },
];

function mount(labels?: readonly string[]): HTMLElement {
  const rows = labels
    ? categories.slice(0, labels.length).map((category, index) => ({
        ...category,
        label: labels[index] ?? "",
      }))
    : categories;
  document.body.innerHTML = renderToStaticMarkup(
    <EventCategoryTabs
      categories={rows}
      renderPanel={(category) => (
        <ul>
          {category.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    />,
  );
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("EventCategoryTabs did not render.");
  }
  return element as HTMLElement;
}

test("the tablist has named tabs, one focusable selected tab, and resolvable controls", async () => {
  const root = mount();
  const tabs = [...root.querySelectorAll<HTMLElement>("[role='tab']")];
  expect(tabs).toHaveLength(3);
  const selected = tabs.filter(
    (tab) => tab.getAttribute("aria-selected") === "true",
  );
  expect(selected).toHaveLength(1);
  expect(selected[0]?.hasAttribute("disabled")).toBe(false);
  expect(tabs.some((tab) => tab.hasAttribute("disabled"))).toBe(false);

  for (const tab of tabs) {
    expect(tab.textContent?.length).toBeGreaterThan(0);
    const controls = tab.getAttribute("aria-controls");
    expect(controls).toBeTruthy();
    const panel = document.getElementById(controls ?? "");
    expect(panel).not.toBeNull();
    expect(panel?.getAttribute("role")).toBe("tabpanel");
    expect(panel?.getAttribute("aria-labelledby")).toBe(tab.id);
  }

  selected[0]?.focus();
  expect(document.activeElement).toBe(selected[0]);
  await expectNoA11yViolations(root.outerHTML);
});

test("a tab with no accessible name is reported", async () => {
  mount(["", "Virtual Events", "Partner Events"]);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});
