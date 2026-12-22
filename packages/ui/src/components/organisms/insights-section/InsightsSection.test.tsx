import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import type { InsightCardProps } from "../../molecules/insight-card";
import { InsightsSection } from "./InsightsSection";

test("renders the header action through Link and ships no raw anchor", () => {
  const html = renderToStaticMarkup(<InsightsSection {...chapter} />);
  const anchor =
    html.match(/<a(?=[^>]*data-slot="insights-section-cta")[^>]*>/)?.[0] ?? "";
  expect(anchor).toContain("underline-offset-4");
  expect(anchor).toContain("transition-colors");
  expect(anchor).toContain("rounded-none!");
  const tokens = anchor.match(/class="([^"]*)"/)?.[1].split(" ") ?? [];
  expect(tokens).not.toContain("underline");
  for (const entry of [
    "inline-flex",
    "items-center",
    "gap-2",
    "text-foreground",
    "text-sm",
  ]) {
    expect(tokens).toContain(entry);
  }
  const directory = path.dirname(new URL(import.meta.url).pathname);
  const source = readFileSync(
    path.join(directory, "InsightsSection.tsx"),
    "utf8",
  );
  expect(source).not.toContain("<a");
  expect(source).not.toContain("<img");
  expect(source).toContain('from "../../atoms/link"');
});

const firstCard: InsightCardProps = {
  href: "#insight-one",
  title: "Encuentro anual del capítulo en Madrid",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Insight",
  imageAlt: "Miembros del capítulo en el encuentro anual",
  date: "4 de diciembre de 2026",
  dateTime: "2026-12-04",
  category: "Evento",
};

const secondCard: InsightCardProps = {
  href: "#insight-two",
  title: "Guía de estudio para la certificación",
  imageSrc: "https://placehold.org/600x600/0a0a0a/ffffff?text=Guide",
  imageAlt: "",
  date: "12 de noviembre de 2026",
  dateTime: "2026-11-12",
  category: "Artículo",
};

const chapter = {
  id: "insights",
  title: "Próximos",
  ctaLabel: "Leer ISC2 Insights",
  ctaHref: "/isc2insights",
  items: [firstCard, secondCard],
} as const;

test("names the section and renders the header action plus the card grid", () => {
  const html = renderToStaticMarkup(<InsightsSection {...chapter} />);
  expect(html).toContain('data-slot="insights-section"');
  expect(html).toMatch(
    /<section(?=[^>]*aria-labelledby="insights")(?=[^>]*bg-background)(?=[^>]*w-full)[^>]*>/,
  );
  expect(html).toMatch(
    /<h2(?=[^>]*id="insights")(?=[^>]*text-foreground)[^>]*>Próximos<\/h2>/,
  );
  const header = html.match(
    /<div data-slot="insights-section-header"[^>]*>/,
  )?.[0];
  expect(header).toBeDefined();
  for (const token of [
    "mb-8",
    "sm:mb-10",
    "space-y-6",
    "sm:space-y-4",
    "md:flex",
    "md:flex-row",
    "md:items-end",
    "md:justify-between",
  ]) {
    expect(header, token).toContain(token);
  }
  expect(html).toMatch(
    /<a(?=[^>]*data-slot="insights-section-cta")(?=[^>]*href="\/isc2insights")(?=[^>]*border-b-2)(?=[^>]*hover:border-brand-on-dark)[^>]*>Leer ISC2 Insights/,
  );
  expect(html).toContain('data-slot="insights-section-cta-chevron"');
  expect(html).toMatch(
    /<svg(?=[^>]*data-slot="insights-section-cta-chevron")(?=[^>]*aria-hidden="true")[^>]*>/,
  );
  expect(html).toMatch(
    /data-slot="insights-section-grid"[^>]*class="[^"]*flex-col[^"]*space-y-5[^"]*md:grid[^"]*md:grid-cols-3[^"]*md:gap-8[^"]*md:space-y-0/,
  );
  expect(html.match(/data-slot="insight-card"/g)?.length).toBe(2);
  expect(html).toContain(">Encuentro anual del capítulo en Madrid<");
  expect(html).toContain('href="#insight-one"');
  expect(html).toContain(">Guía de estudio para la certificación<");
  const section = html.match(/<section[^>]*>/)?.[0] ?? "";
  expect(section).not.toContain("style=");
});

test("renders the title alone when the header action is absent", () => {
  const html = renderToStaticMarkup(
    <InsightsSection id="insights" title="Próximos" items={chapter.items} />,
  );
  expect(html).toContain(">Próximos<");
  expect(html).not.toContain('data-slot="insights-section-cta"');
  expect(html).not.toContain("insights-section-cta-chevron");
  const headerWithoutAction = html.match(
    /<div data-slot="insights-section-header"[^>]*>/,
  )?.[0];
  expect(headerWithoutAction).toBeDefined();
  expect(headerWithoutAction).not.toContain("md:justify-between");
  expect(html).not.toContain("Leer ISC2 Insights");
});

test("handles one, two and three cards in one grid", () => {
  for (const count of [1, 2, 3]) {
    const html = renderToStaticMarkup(
      <InsightsSection
        id="insights"
        title="Próximos"
        items={[
          firstCard,
          secondCard,
          { ...firstCard, href: "#insight-three", title: "Tercera entrada" },
        ].slice(0, count)}
      />,
    );
    expect(html.match(/data-slot="insight-card"/g)?.length).toBe(count);
    expect(html).toContain("md:grid-cols-3");
  }
});

test("omits the grid when there are no items", () => {
  const html = renderToStaticMarkup(
    <InsightsSection id="insights" title="Próximos" items={[]} />,
  );
  expect(html).toContain(">Próximos<");
  expect(html).not.toContain('data-slot="insights-section-grid"');
  expect(html).not.toContain('data-slot="insight-card"');
});

test("renders the same section in English", () => {
  const html = renderToStaticMarkup(
    <InsightsSection
      id="featured"
      title="Featured Insights"
      ctaLabel="Read ISC2 Insights"
      ctaHref="/isc2insights"
      items={[
        {
          ...firstCard,
          href: "#english-insight",
          title: "Chapter annual meeting in Madrid",
          date: "December 4, 2026",
          dateTime: "2026-12-04",
          category: "Event",
        },
      ]}
    />,
  );
  expect(html).toContain('aria-labelledby="featured"');
  expect(html).toContain(">Featured Insights<");
  expect(html).toContain(">Read ISC2 Insights<");
  expect(html).toContain(">Chapter annual meeting in Madrid<");
  expect(html).toContain('href="#english-insight"');
  expect(html).not.toContain("Próximos");
  expect(html).not.toContain("Leer ISC2 Insights");
  expect(html).not.toContain("Encuentro anual");
});

test("insights section source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "InsightsSection.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Próximos|Leer ISC2 Insights|Featured Insights|Read ISC2 Insights|Encuentro anual|Guía de estudio)["']/,
    );
  }
});
