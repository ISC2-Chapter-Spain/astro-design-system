// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import type { InsightCardProps } from "../../molecules/insight-card";
import { InsightsSection } from "./InsightsSection";

const cards: readonly InsightCardProps[] = [
  {
    href: "#insight-one",
    title: "Encuentro anual del capítulo en Madrid",
    imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Insight",
    imageAlt: "Miembros del capítulo en el encuentro anual",
    date: "4 de diciembre de 2026",
    dateTime: "2026-12-04",
    category: "Evento",
  },
  {
    href: "#insight-two",
    title: "Guía de estudio para la certificación",
    imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Guide",
    imageAlt: "",
    date: "12 de noviembre de 2026",
    dateTime: "2026-11-12",
    category: "Artículo",
  },
];

test("the insights section exposes one named region and one heading level", async () => {
  const html = renderToStaticMarkup(
    <InsightsSection
      id="featured-insights"
      title="Featured Insights"
      ctaLabel="Read ISC2 Insights"
      ctaHref="/isc2insights"
      items={cards}
    />,
  );
  expect(html.match(/<h2\b/g)?.length).toBe(1);
  expect(html).not.toContain("<h3");
  expect(html).toContain('aria-labelledby="featured-insights"');
  expect(html).toContain('id="featured-insights"');
  expect(html).toContain('data-slot="insights-section-cta"');
  expect(html).toContain('aria-hidden="true"');
  await expectNoA11yViolations(html);
});

test("the insights section without an action keeps a valid heading and landmarks", async () => {
  const html = renderToStaticMarkup(
    <InsightsSection id="insights" title="Próximos" items={cards} />,
  );
  expect(html.match(/<h2\b/g)?.length).toBe(1);
  expect(html).not.toContain('data-slot="insights-section-cta"');
  await expectNoA11yViolations(html);
});

test("a card with no title or date leaves an unnamed link for axe to report", async () => {
  const html = renderToStaticMarkup(
    <InsightsSection
      id="insights"
      title="Próximos"
      items={[
        {
          href: "#unnamed",
          title: "",
          imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Empty",
          imageAlt: "",
          date: "",
          dateTime: "2026-12-04",
        },
      ]}
    />,
  );
  const violations = await axeViolations(html);
  expect(violations.some((violation) => violation.id === "link-name")).toBe(
    true,
  );
});
