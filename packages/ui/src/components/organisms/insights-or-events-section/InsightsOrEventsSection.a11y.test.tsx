import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { InsightsOrEventsSection } from "./InsightsOrEventsSection";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Insights section did not render.");
  }
  return element as HTMLElement;
}

const chapter = {
  id: "agenda",
  title: "Próximos",
  items: [
    {
      badge: "Evento",
      title: "Encuentro en Madrid",
      text: "El capítulo se reúne en Madrid.",
      href: "#madrid",
      linkLabel: "Ver el evento",
    },
    {
      badge: "Artículo",
      title: "Guía de estudio",
      text: "Una guía para empezar.",
      href: "#guia",
      linkLabel: "Leer el artículo",
    },
  ],
};

test("a named section can receive focus and has no axe violations", async () => {
  const section = mount(<InsightsOrEventsSection {...chapter} />);
  expect(section.tagName).toBe("SECTION");
  expect(section.getAttribute("aria-labelledby")).toBe("agenda");
  const title = section.querySelector("h2");
  expect(title?.id).toBe("agenda");
  expect(title?.textContent).toBe("Próximos");
  const link = section.querySelector("a");
  link?.focus();
  expect(document.activeElement).toBe(link);
  await expectNoA11yViolations(section.outerHTML);
});

test("a link with no accessible name is reported", async () => {
  mount(
    <InsightsOrEventsSection
      {...chapter}
      items={[{ ...chapter.items[0], linkLabel: "" }]}
    />,
  );
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("link-name");
});

test("a section with no items stays clean", async () => {
  const section = mount(
    <InsightsOrEventsSection id="agenda" title="Próximos" items={[]} />,
  );
  expect(section.querySelector("a")).toBeNull();
  await expectNoA11yViolations(section.outerHTML);
});
