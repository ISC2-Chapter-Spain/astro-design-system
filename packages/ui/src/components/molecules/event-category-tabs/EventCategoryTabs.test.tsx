// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { EventCategoryTabs } from "./EventCategoryTabs";
import type { EventCategoryTabsCategory } from "./types";

const categories: readonly EventCategoryTabsCategory<string>[] = [
  { id: "in-person", label: "In-Person Events", items: ["Madrid"] },
  { id: "virtual", label: "Virtual Events", items: ["Online"] },
  { id: "partner", label: "Partner Events", items: ["Barcelona"] },
  { id: "webinars", label: "Webinars", items: ["Security"] },
  { id: "all", label: "Explore All", items: ["Valencia"] },
];

function PanelList({
  category,
}: {
  category: EventCategoryTabsCategory<string>;
}) {
  return (
    <ul>
      {category.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function renderTabs(defaultCategory?: string): string {
  return renderToStaticMarkup(
    <EventCategoryTabs
      categories={categories}
      defaultCategory={defaultCategory}
      renderPanel={(category) => <PanelList category={category} />}
    />,
  );
}

test("renders one scrollable tablist row with every tab wired to its panel", () => {
  document.body.innerHTML = renderTabs();
  const root = document.body.firstElementChild as HTMLElement;
  const tablist = root.querySelector("[role='tablist']");
  const tabs = [...root.querySelectorAll<HTMLElement>("[role='tab']")];
  const panels = [...root.querySelectorAll<HTMLElement>("[role='tabpanel']")];

  expect(root.getAttribute("data-slot")).toBe("event-category-tabs");
  expect(tablist?.tagName).toBe("DIV");
  expect(root.querySelector("nav")).toBeNull();
  expect(tabs).toHaveLength(categories.length);
  expect(panels).toHaveLength(categories.length);
  expect(tabs.map((tab) => tab.textContent)).toEqual(
    categories.map((category) => category.label),
  );
  expect(
    tabs.filter((tab) => tab.getAttribute("aria-selected") === "true"),
  ).toHaveLength(1);
  expect(tabs.some((tab) => tab.hasAttribute("disabled"))).toBe(false);
  expect(tablist?.className).toContain("overflow-auto");
  expect(tablist?.className).toContain("overscroll-x-auto");
  expect(tablist?.className).toContain("flex-nowrap");
  expect(tablist?.className).toContain("space-x-8");
  expect(tablist?.className).toContain("border-y");
  expect(tablist?.className).toContain("py-6");
  expect(tablist?.className).toContain("px-1");
  expect(tabs[0]?.className).toContain("whitespace-nowrap");
  expect(tabs[0]?.className).toContain("rounded-full");
  expect(tabs[0]?.className).toContain("border-2");
  expect(tabs[0]?.className).toContain("data-[state=active]:border-primary");

  tabs.forEach((tab, index) => {
    const controls = tab.getAttribute("aria-controls");
    expect(controls).toBeTruthy();
    const panel = document.getElementById(controls ?? "");
    expect(panel).toBe(panels[index]);
    expect(panel?.getAttribute("aria-labelledby")).toBe(tab.id);
    expect(panel?.hasAttribute("hidden")).toBe(index !== 0);
  });
});

test("uses an explicit default category and falls back to the first one", () => {
  document.body.innerHTML = renderTabs("partner");
  const tabs = [...document.querySelectorAll<HTMLElement>("[role='tab']")];
  const panels = [
    ...document.querySelectorAll<HTMLElement>("[role='tabpanel']"),
  ];
  expect(tabs[2]?.getAttribute("aria-selected")).toBe("true");
  expect(panels[2]?.hasAttribute("hidden")).toBe(false);
  expect(panels[0]?.hasAttribute("hidden")).toBe(true);
  expect(renderTabs("missing")).toContain('aria-selected="true"');

  document.body.innerHTML = renderTabs("missing");
  const fallbackTabs = [
    ...document.querySelectorAll<HTMLElement>("[role='tab']"),
  ];
  expect(fallbackTabs[0]?.getAttribute("aria-selected")).toBe("true");
});

test("selecting another tab changes the selected tab and visible panel", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <EventCategoryTabs
        categories={categories}
        renderPanel={(category) => <PanelList category={category} />}
      />,
    );
  });
  const tabs = [...host.querySelectorAll<HTMLElement>("[role='tab']")];
  const panels = [...host.querySelectorAll<HTMLElement>("[role='tabpanel']")];
  flushSync(() => {
    tabs[1]?.dispatchEvent(
      new MouseEvent("mousedown", { bubbles: true, button: 0 }),
    );
  });
  expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
  expect(tabs[0]?.getAttribute("aria-selected")).toBe("false");
  expect(panels[1]?.hasAttribute("hidden")).toBe(false);
  expect(panels[0]?.hasAttribute("hidden")).toBe(true);
  expect(tabs[1]?.hasAttribute("disabled")).toBe(false);
  root.unmount();
});

test("arrow keys, Home, and End move focus and selection", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <EventCategoryTabs
        categories={categories}
        renderPanel={(category) => <PanelList category={category} />}
      />,
    );
  });
  const tabs = [...host.querySelectorAll<HTMLElement>("[role='tab']")];
  const press = (target: HTMLElement, key: string) => {
    vi.useFakeTimers();
    target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
    flushSync(() => {
      vi.runAllTimers();
    });
    vi.useRealTimers();
  };
  flushSync(() => {
    tabs[0]?.focus();
  });
  press(tabs[0] as HTMLElement, "ArrowRight");
  expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
  expect(document.activeElement).toBe(tabs[1]);
  press(tabs[1] as HTMLElement, "End");
  expect(tabs[4]?.getAttribute("aria-selected")).toBe("true");
  expect(document.activeElement).toBe(tabs[4]);
  press(tabs[4] as HTMLElement, "Home");
  expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
  expect(document.activeElement).toBe(tabs[0]);
  root.unmount();
});

test("event category tabs source ships no product copy, disabled attribute, or raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "EventCategoryTabs.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](In-Person Events|Virtual Events|Partner Events|Webinars|Explore All)["']/,
    );
  }
  const source = readFileSync(
    path.join(directory, "EventCategoryTabs.tsx"),
    "utf8",
  );
  expect(source).not.toMatch(/\bdisabled\b/);
});
