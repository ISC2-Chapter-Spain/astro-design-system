// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import path from "node:path";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import type { EventCardProps } from "../../molecules/event-card";
import { EventsSection } from "./EventsSection";
import type { EventsSectionCategory } from "./types";

const madridEvent: EventCardProps = {
  href: "#madrid-event",
  title: "Chapter meeting in Madrid",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Madrid",
  imageAlt: "Chapter members gathered in Madrid",
  badgeLabel: "In-Person",
  details: [
    { label: "Date", value: "December 4, 2026" },
    { label: "Location", value: "Madrid" },
  ],
};

const barcelonaEvent: EventCardProps = {
  href: "#barcelona-event",
  title: "Study group in Barcelona",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Barcelona",
  imageAlt: "Study group around a table in Barcelona",
  badgeLabel: "In-Person",
  details: [
    { label: "Date", value: "December 12, 2026" },
    { label: "Location", value: "Barcelona" },
  ],
};

const onlineEvent: EventCardProps = {
  href: "#online-event",
  title: "Online security briefing",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Online",
  imageAlt: "Speaker presenting a security briefing remotely",
  badgeLabel: "Virtual",
  details: [
    { label: "Date", value: "December 18, 2026" },
    { label: "Location", value: "Online" },
  ],
};

const webinarEvent: EventCardProps = {
  href: "#webinar-event",
  title: "Certification webinar",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Webinar",
  imageAlt: "Slides on a screen during a certification webinar",
  badgeLabel: "Webinar",
  details: [
    { label: "Date", value: "January 8, 2027" },
    { label: "Location", value: "Online" },
  ],
};

const categories: readonly EventsSectionCategory[] = [
  {
    id: "in-person",
    label: "In-Person Events",
    items: [madridEvent, barcelonaEvent],
  },
  { id: "virtual", label: "Virtual Events", items: [onlineEvent] },
  { id: "partner", label: "Partner Events", items: [] },
  { id: "webinars", label: "Webinars", items: [webinarEvent] },
  {
    id: "all",
    label: "Explore All",
    items: [madridEvent, onlineEvent],
  },
];

const emptyMessage = "No hay eventos en esta categoría.";

function renderSection(defaultCategory?: string): string {
  return renderToStaticMarkup(
    <EventsSection
      categories={categories}
      defaultCategory={defaultCategory}
      emptyMessage={emptyMessage}
    />,
  );
}

test("renders a tab bar over one card grid per category and an explicit empty panel", () => {
  document.body.innerHTML = renderSection();
  const root = document.body.firstElementChild as HTMLElement;
  const tabs = [...root.querySelectorAll<HTMLElement>("[role='tab']")];
  const panels = [...root.querySelectorAll<HTMLElement>("[role='tabpanel']")];
  const expectedCounts = [2, 1, 0, 1, 2];

  expect(root.getAttribute("data-slot")).toBe("events-section");
  expect(tabs).toHaveLength(categories.length);
  expect(panels).toHaveLength(categories.length);
  expect(tabs.map((tab) => tab.textContent)).toEqual(
    categories.map((category) => category.label),
  );

  panels.forEach((panel, index) => {
    expect(panel.querySelectorAll("[data-slot='event-card']")).toHaveLength(
      expectedCounts[index] ?? 0,
    );
    expect(
      panel.querySelectorAll(
        "[data-slot='events-section-grid'], [data-slot='events-section-empty']",
      ),
    ).toHaveLength(1);
    expect(panel.querySelectorAll("[role='tabpanel']")).toHaveLength(0);
  });

  const grid = panels[0]?.querySelector<HTMLElement>(
    "[data-slot='events-section-grid']",
  );
  expect(grid?.className.split(" ")).toEqual(
    expect.arrayContaining([
      "grid",
      "grid-cols-1",
      "sm:grid-cols-2",
      "md:grid-cols-3",
      "gap-6",
      "sm:gap-8",
    ]),
  );
  expect(
    panels[2]?.querySelector<HTMLElement>("[data-slot='events-section-empty']")
      ?.textContent,
  ).toBe(emptyMessage);
  expect(
    panels[2]?.querySelector("[data-slot='events-section-grid']"),
  ).toBeNull();
  expect(panels[2]?.querySelector("[data-slot='event-card']")).toBeNull();
});

test("selects the requested default category and falls back to the first category", () => {
  document.body.innerHTML = renderSection("webinars");
  const tabs = [...document.querySelectorAll<HTMLElement>("[role='tab']")];
  const panels = [
    ...document.querySelectorAll<HTMLElement>("[role='tabpanel']"),
  ];
  expect(tabs[3]?.getAttribute("aria-selected")).toBe("true");
  expect(panels[3]?.hasAttribute("hidden")).toBe(false);
  expect(panels[0]?.hasAttribute("hidden")).toBe(true);

  document.body.innerHTML = renderSection("missing");
  const fallbackTabs = [
    ...document.querySelectorAll<HTMLElement>("[role='tab']"),
  ];
  const fallbackPanels = [
    ...document.querySelectorAll<HTMLElement>("[role='tabpanel']"),
  ];
  expect(fallbackTabs[0]?.getAttribute("aria-selected")).toBe("true");
  expect(fallbackPanels[0]?.hasAttribute("hidden")).toBe(false);
  expect(fallbackPanels[1]?.hasAttribute("hidden")).toBe(true);
});

test("switching tabs shows the matching panel and keeps the others out of the accessibility tree", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(
      <EventsSection categories={categories} emptyMessage={emptyMessage} />,
    );
  });
  const tabs = [...host.querySelectorAll<HTMLElement>("[role='tab']")];
  const panels = [...host.querySelectorAll<HTMLElement>("[role='tabpanel']")];

  expect(panels[0]?.hasAttribute("hidden")).toBe(false);
  expect(panels[1]?.hasAttribute("hidden")).toBe(true);
  expect(
    host.querySelectorAll(
      "[role='tabpanel']:not([hidden]) [data-slot='event-card']",
    ),
  ).toHaveLength(2);

  flushSync(() => {
    tabs[1]?.dispatchEvent(
      new MouseEvent("mousedown", { bubbles: true, button: 0 }),
    );
  });
  expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
  expect(tabs[0]?.getAttribute("aria-selected")).toBe("false");
  expect(panels[1]?.hasAttribute("hidden")).toBe(false);
  expect(panels[0]?.hasAttribute("hidden")).toBe(true);
  expect(panels[0]?.className).not.toContain("opacity-0");
  expect(
    host.querySelectorAll(
      "[role='tabpanel']:not([hidden]) [data-slot='event-card']",
    ),
  ).toHaveLength(1);

  flushSync(() => {
    tabs[2]?.dispatchEvent(
      new MouseEvent("mousedown", { bubbles: true, button: 0 }),
    );
  });
  expect(tabs[2]?.getAttribute("aria-selected")).toBe("true");
  expect(panels[2]?.hasAttribute("hidden")).toBe(false);
  expect(panels[1]?.hasAttribute("hidden")).toBe(true);
  expect(
    host.querySelector("[role='tabpanel']:not([hidden])")?.textContent,
  ).toContain(emptyMessage);
  expect(
    host.querySelectorAll(
      "[role='tabpanel']:not([hidden]) [data-slot='event-card']",
    ),
  ).toHaveLength(0);
  root.unmount();
});

test("events section source composes the tab bar and event card without raw color or fallback copy", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "EventsSection.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](In-Person Events|Virtual Events|Partner Events|Webinars|Explore All|No events|There are no events|No hay eventos)["']/,
    );
  }
  const source = readFileSync(
    path.join(directory, "EventsSection.tsx"),
    "utf8",
  );
  expect(source).toContain("<EventCategoryTabs");
  expect(source).toContain("<EventCard");
  expect(source).not.toMatch(/role=["']tab(list|panel)?["']/);
  expect(source).not.toMatch(
    /history\.(pushState|replaceState)|location\.hash|window\.location/,
  );
  expect(source).not.toMatch(/\bstyle=/);
});
