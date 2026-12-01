import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition } from "../../../../../../tests/integration/page";
import { PdfSampleDocument } from "./PdfSampleDocument";

test("the spanish pdf sample is one page with cover and content templates", () => {
  const html = renderToStaticMarkup(<PdfSampleDocument />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain('data-slot="marketing-page-shell"');
  expect(html).toContain('data-slot="site-header"');
  expect(html).toContain('data-slot="pdf-cover"');
  expect(html).toContain('data-slot="pdf-content-section"');
  expect(html).toContain('data-slot="pdf-document-shell"');
  expect(html).toContain('data-slot="site-footer"');
  expect(html).toContain("Saltar al contenido");
  expect(html).toContain("Documento PDF");
  expect(html).toContain("Portada");
  expect(html).toContain("Contenido");
  expect(html).toContain("Informe anual");
  expect(html).toContain("Misión");
  expect(html).toContain("Formación");
  expect(html).toContain('href="/ds/pdf"');
  expect(html).not.toContain("docraptor");
  expect(html).not.toContain("printnode");
  expect(html).not.toContain("print_api_key");
});

test("the english pdf sample uses the english fixture", () => {
  const html = renderToStaticMarkup(<PdfSampleDocument locale="en" />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html).toContain("Skip to content");
  expect(html).toContain("PDF document");
  expect(html).toContain("Cover");
  expect(html).toContain("Content");
  expect(html).toContain("Annual report");
  expect(html).toContain("Mission");
  expect(html).toContain("Training");
  expect(html).toContain('href="/ds/pdf/en"');
  expect(html).toContain('data-slot="pdf-cover"');
  expect(html).toContain('data-slot="pdf-content-section"');
  expect(html).not.toContain("Saltar al contenido");
  expect(html).not.toContain("Documento PDF");
  expect(html).not.toContain("Portada");
  expect(html).not.toContain("Informe anual");
  expect(html).not.toContain("Misión");
});
