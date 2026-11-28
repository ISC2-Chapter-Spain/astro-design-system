import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { InsightsOrEventsSection } from "./InsightsOrEventsSection";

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
} as const;

test("names the section and shows two teasers", () => {
  const html = renderToStaticMarkup(<InsightsOrEventsSection {...chapter} />);
  expect(html).toContain('data-slot="insights-or-events-section"');
  expect(html).toMatch(
    /<section(?=[^>]*aria-labelledby="agenda")(?=[^>]*bg-background)(?=[^>]*w-full)[^>]*>/,
  );
  expect(html).toMatch(
    /<h2(?=[^>]*id="agenda")(?=[^>]*text-foreground)[^>]*>Próximos<\/h2>/,
  );
  expect(html).toContain("flex-wrap");
  expect(html.match(/data-slot="content-card"/g)?.length).toBe(2);
  expect(html).toContain(">Evento<");
  expect(html).toContain(">Encuentro en Madrid<");
  expect(html).toContain(">El capítulo se reúne en Madrid.<");
  expect(html).toContain('href="#madrid"');
  expect(html).toContain(">Ver el evento<");
  expect(html).toContain(">Artículo<");
  expect(html).toContain(">Guía de estudio<");
  expect(html).toContain('href="#guia"');
  expect(html).toContain(">Leer el artículo<");
  expect(html).toContain("focus-visible:ring-ring");
  const section = html.match(/<section[^>]*>/)?.[0] ?? "";
  expect(section).not.toContain("style=");
});

test("omits the row when there are no items", () => {
  const html = renderToStaticMarkup(
    <InsightsOrEventsSection id="agenda" title="Próximos" items={[]} />,
  );
  expect(html).toContain(">Próximos<");
  expect(html).not.toContain('data-slot="content-card"');
  expect(html).not.toContain("flex-wrap");
  expect(html).not.toContain(">Evento<");
});

test("renders the same section in English", () => {
  const html = renderToStaticMarkup(
    <InsightsOrEventsSection
      id="upcoming"
      title="Coming up"
      items={[
        {
          badge: "Event",
          badgeVariant: "outline",
          title: "Chapter meeting in Madrid",
          text: "The chapter meets in Madrid.",
          href: "#meeting",
          linkLabel: "View the event",
        },
        {
          badge: "Article",
          title: "Study guide",
          text: "A guide to get started.",
          href: "#guide",
          linkLabel: "Read the article",
        },
      ]}
    />,
  );
  expect(html).toContain('aria-labelledby="upcoming"');
  expect(html).toContain(">Coming up<");
  expect(html).toContain('data-variant="outline"');
  expect(html).toContain(">Chapter meeting in Madrid<");
  expect(html).toContain(">The chapter meets in Madrid.<");
  expect(html).toContain('href="#meeting"');
  expect(html).toContain(">View the event<");
  expect(html).toContain(">Study guide<");
  expect(html).toContain(">Read the article<");
  expect(html).not.toContain("Próximos");
  expect(html).not.toContain("Evento");
  expect(html).not.toContain("Encuentro");
  expect(html).not.toContain("Artículo");
  expect(html).not.toContain("Guía");
  expect(html).not.toContain("Ver el evento");
  expect(html).not.toContain("Leer el artículo");
});

test("insights section source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "InsightsOrEventsSection.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Próximos|Evento|Encuentro|Artículo|Guía|Ver el evento|Leer el artículo|Coming up|Chapter meeting|View the event|Study guide|Read the article)["']/,
    );
  }
});
