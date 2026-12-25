import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition } from "../../../../../../tests/integration/page";
import { NewsletterWebPreview } from "./NewsletterWebPreview";

test("the spanish newsletter preview is one page with a story", () => {
  const html = renderToStaticMarkup(<NewsletterWebPreview />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain('data-slot="newsletter-web-preview"');
  expect(html).not.toContain("email-newsletter-shell");
  expect(html).not.toContain("email-branded-header");
  expect(html).not.toContain("email-branded-footer");
  expect(html).toContain('data-slot="newsletter-web-preview-header"');
  expect(html).toContain('data-slot="content-card"');
  expect(html).toContain('data-slot="newsletter-web-preview-footer"');
  expect(html).toContain("Saltar al contenido");
  expect(html).toContain("Boletín");
  expect(html).toContain("Encuentro en Madrid");
  expect(html).toContain('href="/ds/newsletter"');
});

test("the english newsletter preview uses the english fixture", () => {
  const html = renderToStaticMarkup(<NewsletterWebPreview locale="en" />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html).toContain("Skip to content");
  expect(html).toContain("Newsletter");
  expect(html).toContain("Chapter meeting in Madrid");
  expect(html).toContain('href="/ds/newsletter/en"');
  expect(html).not.toContain("Saltar al contenido");
  expect(html).not.toContain("Boletín");
  expect(html).not.toContain("Encuentro en Madrid");
});
