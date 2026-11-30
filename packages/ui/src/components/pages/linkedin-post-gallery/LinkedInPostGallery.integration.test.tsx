import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition } from "../../../../../../tests/integration/page";
import { LinkedInPostGallery } from "./LinkedInPostGallery";

test("the spanish linkedin gallery is one page with both post templates", () => {
  const html = renderToStaticMarkup(<LinkedInPostGallery />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain('data-slot="marketing-page-shell"');
  expect(html).toContain('data-slot="site-header"');
  expect(html).toContain('data-slot="linked-in-post-single-image"');
  expect(html).toContain('data-slot="linked-in-post-carousel-slide"');
  expect(html).toContain('data-slot="linked-in-post-shell"');
  expect(html).toContain('data-slot="site-footer"');
  expect(html).toContain("Saltar al contenido");
  expect(html).toContain("Publicaciones LinkedIn");
  expect(html).toContain("Imagen única");
  expect(html).toContain("Carrusel");
  expect(html).toContain("Próximo encuentro");
  expect(html).toContain("1 / 3");
  expect(html).toContain('href="/ds/linkedin"');
  expect(html).not.toContain("oauth");
  expect(html).not.toContain("access_token");
  expect(html).not.toContain("api.linkedin.com");
});

test("the english linkedin gallery uses the english fixture", () => {
  const html = renderToStaticMarkup(<LinkedInPostGallery locale="en" />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html).toContain("Skip to content");
  expect(html).toContain("LinkedIn posts");
  expect(html).toContain("Single image");
  expect(html).toContain("Carousel");
  expect(html).toContain("Next meetup");
  expect(html).toContain("1 / 3");
  expect(html).toContain('href="/ds/linkedin/en"');
  expect(html).toContain('data-slot="linked-in-post-single-image"');
  expect(html).toContain('data-slot="linked-in-post-carousel-slide"');
  expect(html).not.toContain("Saltar al contenido");
  expect(html).not.toContain("Publicaciones LinkedIn");
  expect(html).not.toContain("Imagen única");
  expect(html).not.toContain("Próximo encuentro");
});
