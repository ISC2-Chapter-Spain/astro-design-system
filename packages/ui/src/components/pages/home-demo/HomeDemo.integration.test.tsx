import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition } from "../../../../../../tests/integration/page";
import { HomeDemo } from "./HomeDemo";

test("the spanish home demo is one page with the chapter introduction", () => {
  const html = renderToStaticMarkup(<HomeDemo />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain('data-slot="marketing-page-shell"');
  expect(html).toContain('data-slot="site-header"');
  expect(html).toContain('data-slot="home-banner"');
  expect(html).toContain('data-slot="home-banner-image"');
  expect(html).toContain(
    "https://placehold.org/900x1200/0a0a0a/ffffff?text=Hero",
  );
  expect(html).toContain('data-slot="mission-section"');
  expect(html).toContain('data-slot="insights-section"');
  expect(html).toContain('data-slot="insights-section-grid"');
  expect(html.match(/data-slot="insight-card"/g)?.length).toBe(2);
  expect(html).toContain('data-slot="site-footer"');
  expect(html).toContain("Saltar al contenido");
  expect(html).toContain("Capítulo de España");
  expect(html).toContain("Misión");
  expect(html).toContain("Próximos");
});

test("the english home demo uses the english fixture", () => {
  const html = renderToStaticMarkup(<HomeDemo locale="en" />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html).toContain("Skip to content");
  expect(html).toContain("Meet the chapter");
  expect(html).toContain("Mission");
  expect(html).toContain("Coming up");
  expect(html).not.toContain("Saltar al contenido");
  expect(html).not.toContain("Misión");
});
