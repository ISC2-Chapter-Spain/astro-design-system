import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { PdfContentSection } from "./PdfContentSection";
import { pdfContentSectionVariants } from "./types";

test("renders the PDF page with heading, body, and bullets", () => {
  const html = renderToStaticMarkup(
    <PdfContentSection
      id="document"
      bodyId="content"
      headerLabel="ISC2 Chapter Spain"
      heading="Misión"
      body={<p>El capítulo reúne a profesionales de la ciberseguridad.</p>}
      bullets={["Formación", "Comunidad"]}
      pageLabel="2"
    />,
  );
  expect(html).toContain('data-slot="pdf-content-section"');
  expect(html).toContain('data-slot="pdf-document-shell"');
  expect(html).toContain('data-slot="pdf-document-shell-header"');
  expect(html).toContain('data-slot="pdf-document-shell-body"');
  expect(html).toContain('data-slot="pdf-document-shell-footer"');
  expect(html).toContain('id="document"');
  expect(html).toContain('id="content"');
  expect(html).toContain(">ISC2 Chapter Spain<");
  expect(html).toContain(">Misión<");
  expect(html).toContain(
    ">El capítulo reúne a profesionales de la ciberseguridad.<",
  );
  expect(html).toContain(">Formación<");
  expect(html).toContain(">Comunidad<");
  expect(html).toContain(">2<");
  expect(html).toContain("<ul");
  expect(html).toContain("aspect-[210/297]");
  expect(html).toContain("bg-background");
  expect(html).toContain("text-foreground");
  expect(html).toContain("font-sans");
  expect(html).not.toContain("docraptor");
  expect(html).not.toContain("printnode");
  expect(html).not.toContain("print_api_key");
});

test("omits header, bullets, and footer when they are absent", () => {
  const html = renderToStaticMarkup(
    <PdfContentSection
      heading="Mission"
      body={<p>The chapter brings cybersecurity professionals together.</p>}
    />,
  );
  expect(html).toContain(">Mission<");
  expect(html).toContain(
    ">The chapter brings cybersecurity professionals together.<",
  );
  expect(html).not.toContain('data-slot="pdf-document-shell-header"');
  expect(html).not.toContain('data-slot="pdf-document-shell-footer"');
  expect(html).not.toContain("<ul");
  expect(html).not.toContain("Formación");
});

test("variants keep the content page width", () => {
  expect(pdfContentSectionVariants()).toContain("w-full");
  expect(pdfContentSectionVariants()).toContain("max-w-xl");
  expect(pdfContentSectionVariants({ className: "ring-1" })).toContain(
    "ring-1",
  );
});

test("the organism keeps the PDF page without importing a template", () => {
  const source = readFileSync(
    "packages/ui/src/components/organisms/pdf-content-section/PdfContentSection.tsx",
    "utf8",
  );
  const types = readFileSync(
    "packages/ui/src/components/organisms/pdf-content-section/types.ts",
    "utf8",
  );
  expect(source).not.toMatch(/templates\//);
  expect(source).not.toContain("PdfDocumentShell");
  expect(source).toContain('data-slot="pdf-document-shell"');
  expect(source).toContain('data-slot="pdf-document-shell-body"');
  expect(types).toContain("aspect-[210/297]");
  expect(types).toContain("aspect-[17/22]");
});
