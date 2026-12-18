import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition } from "../../../../../../tests/integration/page";
import { InsightsIndexShell } from "../../templates/insights-index-shell";
import { insightsIndexDemoCopy } from "./copy";
import { InsightsIndexDemo } from "./InsightsIndexDemo";

function compareFixture(locale: "es" | "en") {
  const copy = insightsIndexDemoCopy[locale];
  const html = renderToStaticMarkup(<InsightsIndexDemo locale={locale} />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain('data-slot="marketing-page-shell"');
  expect(html).toContain('data-slot="insights-index-shell"');
  expect(html).toContain('data-slot="insights-index-shell-grid"');
  expect(html).toContain('data-slot="site-header"');
  expect(html).toContain('data-slot="site-footer"');
  expect(html).toContain(`href="${copy.homeHref}"`);
  expect(html).toContain(`>${copy.title}<`);
  expect(html).toContain(`>${copy.intro}<`);
  expect(html.match(/data-slot="insight-card"/g)?.length).toBe(
    copy.articles.length,
  );
  expect(copy.articles.length).toBe(7);
  for (const article of copy.articles) {
    expect(html).toContain(`href="${article.href}"`);
    expect(html).toContain(article.title);
    expect(html).toContain(article.date);
    expect(html).toMatch(new RegExp(`date[Tt]ime="${article.dateTime}"`));
    expect(html).toContain(article.category);
    expect(html).toContain(`alt="${article.imageAlt}"`);
  }
  return html;
}

test("the spanish news listing renders every teaser from the fixture", () => {
  const html = compareFixture("es");
  expect(html).toContain("Saltar al contenido");
  expect(html).toContain("Noticias del capítulo");
  expect(html).not.toContain(insightsIndexDemoCopy.en.title);
  expect(html).not.toContain(insightsIndexDemoCopy.en.intro);
});

test("the english news listing renders every teaser from the english fixture", () => {
  const html = compareFixture("en");
  expect(html).toContain("Skip to content");
  expect(html).toContain("Chapter news");
  expect(html).not.toContain(insightsIndexDemoCopy.es.title);
  expect(html).not.toContain(insightsIndexDemoCopy.es.intro);
  expect(html).not.toContain("Saltar al contenido");
});

test("the grid uses the house listing columns at each breakpoint", () => {
  const html = renderToStaticMarkup(<InsightsIndexDemo />);
  const grid = html.match(
    /<div data-slot="insights-index-shell-grid" class="([^"]+)"/,
  )?.[1];
  expect(grid).toBe("grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3");
});

test("an empty listing shows the empty label, no grid and no card", () => {
  const html = renderToStaticMarkup(
    <InsightsIndexShell
      title="Noticias del capítulo"
      emptyLabel="Todavía no hay noticias publicadas."
      items={[]}
    />,
  );
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain(
    '<p data-slot="insights-index-shell-empty" class="font-sans text-muted-foreground">Todavía no hay noticias publicadas.</p>',
  );
  expect(html).not.toContain('data-slot="insights-index-shell-grid"');
  expect(html).not.toContain('data-slot="insight-card"');
  expect(html).not.toContain("sm:grid-cols-2");
});

test("the shell renders one card per item and no intro when intro is omitted", () => {
  const items = insightsIndexDemoCopy.es.articles.map((article) => ({
    href: article.href,
    title: article.title,
    imageSrc: "data:image/svg+xml;base64,AA==",
    imageAlt: article.imageAlt,
    date: article.date,
    dateTime: article.dateTime,
    category: article.category,
  }));
  const html = renderToStaticMarkup(
    <InsightsIndexShell
      title="Noticias del capítulo"
      items={items}
      emptyLabel="Todavía no hay noticias publicadas."
    />,
  );
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html.match(/data-slot="insight-card"/g)?.length).toBe(items.length);
  expect(html).not.toContain('data-slot="insights-index-shell-intro"');
  expect(html).not.toContain('data-slot="insights-index-shell-empty"');
  expect(html).not.toContain("<header");
  expect(html).not.toContain("<footer");
});

test("the shell frames the cards inside the main region", () => {
  const html = renderToStaticMarkup(<InsightsIndexDemo />);
  const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
  if (!main) {
    throw new Error("Main region did not render.");
  }
  expect(main).toContain('data-slot="insights-index-shell"');
  expect(main).toContain('data-slot="insights-index-shell-grid"');
  expect(main.match(/data-slot="insight-card"/g)?.length).toBe(7);
  expect(main).not.toContain('data-slot="site-header"');
});

test("the demo source ships no product copy, raw pixel, or raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of [
    "copy.ts",
    "InsightsIndexDemo.tsx",
    "index.ts",
    "../../templates/insights-index-shell/types.ts",
    "../../templates/insights-index-shell/InsightsIndexShell.tsx",
    "../../templates/insights-index-shell/index.ts",
  ]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
  }
  const source = readFileSync(
    path.join(directory, "InsightsIndexDemo.tsx"),
    "utf8",
  );
  const shell = readFileSync(
    path.join(
      directory,
      "../../templates/insights-index-shell/InsightsIndexShell.tsx",
    ),
    "utf8",
  );
  for (const locale of ["es", "en"] as const) {
    const copy = insightsIndexDemoCopy[locale];
    for (const literal of [
      copy.title,
      copy.intro,
      copy.emptyLabel,
      ...copy.articles.flatMap((article) => [
        article.title,
        article.date,
        article.category,
      ]),
    ]) {
      if (literal.length < 4 || !/[a-z]{3}/i.test(literal)) {
        continue;
      }
      expect(source, literal).not.toContain(literal);
      expect(shell, literal).not.toContain(literal);
    }
  }
});

test("the public entry exports the shell and the demo", async () => {
  const entry = await import("../../../index");
  expect(typeof entry.InsightsIndexShell).toBe("function");
  expect(typeof entry.InsightsIndexDemo).toBe("function");
  expect(typeof entry.insightsIndexShellVariants).toBe("function");
  expect(typeof entry.insightsIndexShellGridVariants).toBe("function");
  expect(entry.insightsIndexDemoCopy.es.articles.length).toBe(7);
  expect(entry.insightsIndexDemoCopy.en.articles.length).toBe(7);
}, 30000);
