import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition } from "../../../../../../tests/integration/page";
import { DocsCatalogIndex } from "./DocsCatalogIndex";

test("the spanish catalog index is one page that lists the home demo", () => {
  const html = renderToStaticMarkup(<DocsCatalogIndex />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain('id="pages"');
  expect(html).toContain('data-slot="docs-catalog-shell"');
  expect(html).toContain('data-slot="site-header"');
  expect(html).toContain('data-slot="docs-catalog-index-nav"');
  expect(html).toContain('data-slot="content-card"');
  expect(html).toContain("Saltar al contenido");
  expect(html).toContain("Catálogo");
  expect(html).toContain("Páginas");
  expect(html).toContain("Inicio");
  expect(html).toContain('href="/ds/home"');
});

test("the english catalog index uses the english fixture", () => {
  const html = renderToStaticMarkup(<DocsCatalogIndex locale="en" />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html).toContain("Skip to content");
  expect(html).toContain("Catalog");
  expect(html).toContain("Pages");
  expect(html).toContain("Home");
  expect(html).toContain('href="/ds/home/en"');
  expect(html).not.toContain("Saltar al contenido");
  expect(html).not.toContain("Catálogo");
  expect(html).not.toContain("Páginas");
  expect(html).not.toContain("Inicio");
});
