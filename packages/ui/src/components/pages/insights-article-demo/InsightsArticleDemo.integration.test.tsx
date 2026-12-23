import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition } from "../../../../../../tests/integration/page";
import { InsightsArticleShell } from "../../templates/insights-article-shell";
import { type InsightsArticleDemoBlock, insightsArticleDemoCopy } from "./copy";
import { InsightsArticleDemo } from "./InsightsArticleDemo";

function blockLiterals(block: InsightsArticleDemoBlock): string[] {
  switch (block.kind) {
    case "paragraph":
    case "subheading":
    case "code":
      return [block.text];
    case "list":
      return [...block.items];
    case "quote":
      return [block.text, block.attribution];
    case "link":
      return [block.text, block.linkLabel, block.closing];
    case "image":
      return [block.alt, block.caption];
  }
}

function compareFixture(locale: "es" | "en") {
  const copy = insightsArticleDemoCopy[locale];
  const article = copy.article;
  const html = renderToStaticMarkup(<InsightsArticleDemo locale={locale} />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain('data-slot="marketing-page-shell"');
  expect(html).toContain('data-slot="insights-article-shell"');
  expect(html).toContain("<article");
  expect(html).toContain('data-slot="site-header"');
  expect(html).toContain('data-slot="site-footer"');
  expect(html).toContain(`href="${copy.homeHref}"`);
  expect(html).toContain(`>${article.title}<`);
  expect(html).toContain(article.category);
  for (const piece of [article.author, article.date, article.readingTime]) {
    expect(html).toContain(`>${piece}<`);
  }
  expect(html).toContain(`alt="${article.coverAlt}"`);
  expect(html).toContain('data-slot="insights-article-shell-cover"');
  expect(html).toContain('data-slot="prose"');
  expect(html).toContain(`aria-label="${article.navLabel}"`);
  expect(html).toContain(`href="${article.previous.href}"`);
  expect(html).toContain(article.previous.label);
  expect(html).toContain(`href="${article.next.href}"`);
  expect(html).toContain(article.next.label);
  expect(article.sections.length).toBe(6);
  for (const section of article.sections) {
    expect(html).toContain(`>${section.heading}</h2>`);
    for (const block of section.blocks) {
      if (block.kind === "paragraph" || block.kind === "subheading") {
        expect(html).toContain(block.text);
      }
      if (block.kind === "list") {
        for (const item of block.items) {
          expect(html).toContain(`<li>${item}</li>`);
        }
      }
      if (block.kind === "quote") {
        expect(html).toContain(block.text);
        expect(html).toContain(block.attribution);
      }
      if (block.kind === "link") {
        expect(html).toContain(`href="${block.linkHref}"`);
        expect(html).toContain(block.linkLabel);
      }
      if (block.kind === "image") {
        expect(html).toContain(`alt="${block.alt}"`);
        expect(html).toContain(block.caption);
      }
      if (block.kind === "code") {
        expect(html).toContain(block.text.split("\n")[0]);
      }
    }
  }
  return html;
}

test("the spanish article renders every fixture section inside the shell", () => {
  const html = compareFixture("es");
  expect(html).toContain("Saltar al contenido");
  expect(html).not.toContain(insightsArticleDemoCopy.en.article.title);
});

test("the english article renders every fixture section inside the shell", () => {
  const html = compareFixture("en");
  expect(html).toContain("Skip to content");
  expect(html).not.toContain(insightsArticleDemoCopy.es.article.title);
  expect(html).not.toContain("Saltar al contenido");
});

test("both fixtures carry the body shapes the issue asks for", () => {
  for (const locale of ["es", "en"] as const) {
    const article = insightsArticleDemoCopy[locale].article;
    const blocks = article.sections.flatMap((section) => section.blocks);
    const kinds = new Set(blocks.map((block) => block.kind));
    expect(kinds.has("paragraph")).toBe(true);
    expect(kinds.has("subheading")).toBe(true);
    expect(kinds.has("list")).toBe(true);
    expect(kinds.has("quote")).toBe(true);
    expect(kinds.has("link")).toBe(true);
    expect(kinds.has("image")).toBe(true);
    expect(kinds.has("code")).toBe(true);
    const lists = blocks.filter((block) => block.kind === "list");
    expect(lists.some((list) => list.ordered === true)).toBe(true);
    expect(lists.some((list) => !list.ordered)).toBe(true);
    expect(article.previous.label.length).toBeGreaterThan(0);
    expect(article.next.label.length).toBeGreaterThan(0);
  }
});

test("each fixture renders one h1 and skips no heading level", () => {
  for (const locale of ["es", "en"] as const) {
    const html = renderToStaticMarkup(<InsightsArticleDemo locale={locale} />);
    // The header keeps its closed menu panels in the DOM with their block titles,
    // so the article heading structure is read from the main region.
    const main = html.slice(html.indexOf("<main"), html.lastIndexOf("</main>"));
    expect(main.length).toBeGreaterThan(0);
    const levels = [...main.matchAll(/<h([1-6])\b/g)].map((match) =>
      Number(match[1]),
    );
    expect(levels.length).toBeGreaterThan(0);
    expect(levels.filter((level) => level === 1).length).toBe(1);
    expect(levels[0]).toBe(1);
    expect(levels).toContain(2);
    expect(levels).toContain(3);
    for (let index = 1; index < levels.length; index += 1) {
      expect(levels[index] - levels[index - 1]).toBeLessThanOrEqual(1);
    }
  }
});

test("the cover figure renders only when a cover is supplied", () => {
  const withCover = renderToStaticMarkup(
    <InsightsArticleShell
      title="Guía para preparar tu primera certificación"
      cover={{ src: "data:image/svg+xml;base64,AA==", alt: "Portada" }}
    >
      <p>Cuerpo del artículo.</p>
    </InsightsArticleShell>,
  );
  expect(withCover).toContain('data-slot="insights-article-shell-cover"');
  expect(withCover).toContain('alt="Portada"');
  expect(withCover).toContain('src="data:image/svg+xml;base64,AA=="');
  expect(withCover).toContain('data-slot="prose"');

  const withoutCover = renderToStaticMarkup(
    <InsightsArticleShell title="Guía para preparar tu primera certificación">
      <p>Cuerpo del artículo.</p>
    </InsightsArticleShell>,
  );
  expect(withoutCover.match(/<h1\b/g)?.length).toBe(1);
  expect(withoutCover).not.toContain(
    'data-slot="insights-article-shell-cover"',
  );
  expect(withoutCover).not.toContain("<figure");
  expect(withoutCover).not.toContain("<img");
  expect(withoutCover).toContain('data-slot="prose"');
});

test("the shell rejects a blank cover alt and an unnamed neighbour navigation", () => {
  expect(() =>
    renderToStaticMarkup(
      <InsightsArticleShell
        title="Título"
        cover={{ src: "data:image/svg+xml;base64,AA==", alt: "   " }}
      />,
    ),
  ).toThrow("InsightsArticleShell cover image requires a non-empty alt.");
  expect(() =>
    renderToStaticMarkup(
      <InsightsArticleShell
        title="Título"
        previous={{ label: "Anterior", href: "/ds/insights/uno" }}
      />,
    ),
  ).toThrow("InsightsArticleShell previous/next navigation requires navLabel.");
});

test("the neighbour navigation renders only the entries supplied, labelled", () => {
  const two = renderToStaticMarkup(
    <InsightsArticleShell
      title="Título"
      navLabel="Seguir leyendo"
      previous={{ label: "Anterior", href: "/ds/insights/uno" }}
      next={{ label: "Siguiente", href: "/ds/insights/tres" }}
    />,
  );
  const nav = two.match(
    /<nav data-slot="insights-article-shell-nav"[^>]*>[\s\S]*?<\/nav>/,
  )?.[0];
  expect(nav).toContain('aria-label="Seguir leyendo"');
  expect(nav?.match(/<a\b/g)?.length).toBe(2);

  const one = renderToStaticMarkup(
    <InsightsArticleShell
      title="Título"
      navLabel="Seguir leyendo"
      next={{ label: "Siguiente", href: "/ds/insights/tres" }}
    />,
  );
  expect(one.match(/data-slot="insights-article-shell-nav"/g)?.length).toBe(1);
  expect(one.match(/<a\b/g)?.length).toBe(1);
  expect(one).not.toContain('href="/ds/insights/uno"');

  const none = renderToStaticMarkup(<InsightsArticleShell title="Título" />);
  expect(none).not.toContain('data-slot="insights-article-shell-nav"');
  expect(none).not.toContain("<nav");
});

test("the metadata row renders only the prepared pieces supplied", () => {
  const one = renderToStaticMarkup(
    <InsightsArticleShell title="Título" author="Ana Pérez" />,
  );
  expect(
    one.match(/data-slot="insights-article-shell-meta-item"/g)?.length,
  ).toBe(1);
  expect(one).not.toContain('aria-hidden="true">·<');
  const none = renderToStaticMarkup(<InsightsArticleShell title="Título" />);
  expect(none).not.toContain('data-slot="insights-article-shell-meta"');
});

test("the article sits inside the main region and the navigation closes it", () => {
  const html = renderToStaticMarkup(<InsightsArticleDemo />);
  const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
  if (!main) {
    throw new Error("Main region did not render.");
  }
  expect(main).toContain('data-slot="insights-article-shell"');
  expect(main).toContain('data-slot="prose"');
  expect(main).not.toContain('data-slot="site-header"');
  const proseEnd = main.indexOf("</div>", main.indexOf('data-slot="prose"'));
  const navStart = main.indexOf('data-slot="insights-article-shell-nav"');
  expect(navStart).toBeGreaterThan(proseEnd);
});

test("the demo source ships no product copy, raw pixel, or raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of [
    "copy.ts",
    "InsightsArticleDemo.tsx",
    "index.ts",
    "../../templates/insights-article-shell/types.ts",
    "../../templates/insights-article-shell/InsightsArticleShell.tsx",
    "../../templates/insights-article-shell/index.ts",
  ]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
  }
  const source = readFileSync(
    path.join(directory, "InsightsArticleDemo.tsx"),
    "utf8",
  );
  const shell = readFileSync(
    path.join(
      directory,
      "../../templates/insights-article-shell/InsightsArticleShell.tsx",
    ),
    "utf8",
  );
  for (const locale of ["es", "en"] as const) {
    const copy = insightsArticleDemoCopy[locale];
    const article = copy.article;
    const literals = [
      article.title,
      article.category,
      article.author,
      article.date,
      article.readingTime,
      article.coverAlt,
      article.navLabel,
      article.previous.label,
      article.next.label,
      ...article.sections.flatMap((section) => [
        section.heading,
        ...section.blocks.flatMap(blockLiterals),
      ]),
    ];
    for (const literal of literals) {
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
  expect(typeof entry.InsightsArticleShell).toBe("function");
  expect(typeof entry.InsightsArticleDemo).toBe("function");
  expect(typeof entry.insightsArticleShellVariants).toBe("function");
  expect(typeof entry.insightsArticleShellMetaVariants).toBe("function");
  expect(typeof entry.insightsArticleShellNavListVariants).toBe("function");
  expect(entry.insightsArticleDemoCopy.es.article.sections.length).toBe(6);
  expect(entry.insightsArticleDemoCopy.en.article.sections.length).toBe(6);
}, 30000);
