// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import type { EventCardProps } from "../../molecules/event-card";
import { EventsSection } from "./EventsSection";
import type { EventsSectionCategory } from "./types";

const card: EventCardProps = {
  href: "#chapter-event",
  title: "Encuentro anual del capítulo en Madrid",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Event",
  imageAlt: "Miembros del capítulo en el encuentro anual",
  badgeLabel: "Presencial",
  details: [
    { label: "Fecha", value: "4 de diciembre de 2026" },
    { label: "Lugar", value: "Madrid" },
  ],
};

const categories: readonly EventsSectionCategory[] = [
  { id: "in-person", label: "In-Person Events", items: [card] },
  { id: "virtual", label: "Virtual Events", items: [] },
  { id: "partner", label: "Partner Events", items: [card] },
];

function mount(defaultCategory?: string): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(
    <EventsSection
      categories={categories}
      defaultCategory={defaultCategory}
      emptyMessage="No hay eventos en esta categoría."
    />,
  );
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("EventsSection did not render.");
  }
  return element as HTMLElement;
}

test("wires each tab and panel both ways and keeps inactive panels hidden", async () => {
  const root = mount();
  const tabs = [...root.querySelectorAll<HTMLElement>("[role='tab']")];
  const panels = [...root.querySelectorAll<HTMLElement>("[role='tabpanel']")];
  expect(tabs).toHaveLength(categories.length);
  expect(panels).toHaveLength(categories.length);

  tabs.forEach((tab, index) => {
    const controls = tab.getAttribute("aria-controls");
    expect(controls).toBeTruthy();
    const panel = document.getElementById(controls ?? "");
    expect(panel).toBe(panels[index]);
    expect(panel?.getAttribute("aria-labelledby")).toBe(tab.id);
    expect(panel?.hasAttribute("hidden")).toBe(index !== 0);
    expect(
      panel?.querySelectorAll(
        "[data-slot='events-section-grid'], [data-slot='events-section-empty']",
      ),
    ).toHaveLength(1);
    expect(panel?.querySelectorAll("[role='tabpanel']")).toHaveLength(0);
  });

  await expectNoA11yViolations(root.outerHTML);
});

test("an empty category keeps the caller message in its named panel", async () => {
  const root = mount("virtual");
  const selected = root.querySelector<HTMLElement>(
    "[role='tab'][aria-selected='true']",
  );
  const panel = root.querySelector<HTMLElement>(
    "[role='tabpanel']:not([hidden])",
  );
  expect(selected?.textContent).toBe("Virtual Events");
  expect(panel?.getAttribute("aria-labelledby")).toBe(selected?.id);
  expect(panel?.querySelector("[data-slot='events-section-grid']")).toBeNull();
  expect(
    panel?.querySelector("[data-slot='events-section-empty']")?.textContent,
  ).toBe("No hay eventos en esta categoría.");
  await expectNoA11yViolations(root.outerHTML);
});

test("a category with an empty label leaves a nameless tab for axe to report", async () => {
  document.body.innerHTML = renderToStaticMarkup(
    <EventsSection
      categories={[{ id: "unnamed", label: "", items: [] }]}
      emptyMessage="No hay eventos en esta categoría."
    />,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});
