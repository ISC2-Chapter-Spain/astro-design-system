import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  chapterSpainLockupLogoSrc,
  chapterSpainLogoAlt,
} from "../../../assets/brand/logo-src";
import { PdfCover } from "./PdfCover";
import { pdfCoverVariants } from "./types";

const logoSrc = chapterSpainLockupLogoSrc;
const logoAlt = chapterSpainLogoAlt;

test("renders the cover brand through Link and Image and ships no raw element", () => {
  const html = renderToStaticMarkup(
    <PdfCover
      id="document"
      bodyId="content"
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      title="Informe anual"
      subtitle="Capítulo de España"
      date="2026"
    />,
  );
  const anchor =
    html.match(/<a(?=[^>]*data-slot="pdf-cover-home")[^>]*>/)?.[0] ?? "";
  expect(anchor).toContain("underline-offset-4");
  const anchorTokens = anchor.match(/class="([^"]*)"/)?.[1].split(" ") ?? [];
  expect(anchorTokens).not.toContain("underline");
  expect(anchorTokens).toContain("inline-flex");
  const image =
    html.match(/<img(?=[^>]*data-slot="pdf-cover-logo")[^>]*>/)?.[0] ?? "";
  for (const entry of [
    "block",
    "max-w-full",
    "max-w-none!",
    "h-10",
    "w-auto",
    'loading="eager"',
    'alt="' + logoAlt + '"',
  ]) {
    expect(image).toContain(entry);
  }
  const source = readFileSync(
    "packages/ui/src/components/organisms/pdf-cover/PdfCover.tsx",
    "utf8",
  );
  expect(source).not.toMatch(/<a[\s>]/);
  expect(source).not.toContain("<img");
  expect(source).toContain('from "../../atoms/link"');
  expect(source).toContain('from "../../atoms/image"');
});

test("renders the PDF page with cover brand slots", () => {
  const html = renderToStaticMarkup(
    <PdfCover
      id="document"
      bodyId="content"
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      title="Informe anual"
      subtitle="Capítulo de España"
      date="2026"
    />,
  );
  expect(html).toContain('data-slot="pdf-cover"');
  expect(html).toContain('data-slot="pdf-document-shell"');
  expect(html).toContain('data-slot="pdf-document-shell-header"');
  expect(html).toContain('data-slot="pdf-document-shell-body"');
  expect(html).toContain('data-slot="pdf-document-shell-footer"');
  expect(html).toContain('id="document"');
  expect(html).toContain('id="content"');
  expect(html).toContain('href="https://www.isc2chapter-spain.com"');
  expect(html).toContain(`src="${logoSrc}"`);
  expect(html).toContain(`alt="${logoAlt}"`);
  expect(html).toContain(">Informe anual<");
  expect(html).toContain(">Capítulo de España<");
  expect(html).toContain(">2026<");
  expect(html).toContain("aspect-[210/297]");
  expect(html).toContain("bg-background");
  expect(html).toContain("text-foreground");
  expect(html).toContain("font-sans");
  expect(html).not.toContain("docraptor");
  expect(html).not.toContain("printnode");
  expect(html).not.toContain("print_api_key");
});

test("omits the date footer when the date is absent", () => {
  const html = renderToStaticMarkup(
    <PdfCover
      homeHref="https://www.isc2chapter-spain.com"
      logoSrc={logoSrc}
      logoAlt={logoAlt}
      title="Annual report"
      subtitle="ISC2 Chapter Spain"
    />,
  );
  expect(html).toContain(">Annual report<");
  expect(html).toContain(">ISC2 Chapter Spain<");
  expect(html).not.toContain('data-slot="pdf-document-shell-footer"');
  expect(html).not.toContain(">2026<");
});

test("variants keep the cover page width", () => {
  expect(pdfCoverVariants()).toContain("w-full");
  expect(pdfCoverVariants()).toContain("max-w-xl");
  expect(pdfCoverVariants({ className: "ring-1" })).toContain("ring-1");
});

test("the organism keeps the PDF page without importing a template", () => {
  const source = readFileSync(
    "packages/ui/src/components/organisms/pdf-cover/PdfCover.tsx",
    "utf8",
  );
  const types = readFileSync(
    "packages/ui/src/components/organisms/pdf-cover/types.ts",
    "utf8",
  );
  expect(source).not.toMatch(/templates\//);
  expect(source).not.toContain("PdfDocumentShell");
  expect(source).toContain('data-slot="pdf-document-shell"');
  expect(source).toContain('data-slot="pdf-document-shell-body"');
  expect(types).toContain("aspect-[210/297]");
  expect(types).toContain("aspect-[17/22]");
});
