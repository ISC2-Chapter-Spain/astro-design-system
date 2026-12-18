import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition } from "../../../../../../tests/integration/page";
import { LegalPageShell } from "../../templates/legal-page-shell";
import { privacyPolicyDemoCopy } from "./copy";
import { PrivacyPolicyDemo } from "./PrivacyPolicyDemo";

function anchorTargets(html: string): string[] {
  const nav = html.match(
    /<nav data-slot="legal-page-shell-toc"[\s\S]*?<\/nav>/,
  )?.[0];
  if (!nav) {
    throw new Error("Table of contents nav did not render.");
  }
  return [...nav.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
}

test("the spanish privacy policy is one page with header, shell, body and footer", () => {
  const html = renderToStaticMarkup(<PrivacyPolicyDemo />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain('data-slot="marketing-page-shell"');
  expect(html).toContain('data-slot="legal-page-shell"');
  expect(html).toContain('data-slot="prose"');
  expect(html).toContain('data-slot="site-header"');
  expect(html).toContain('data-slot="site-footer"');
  expect(html).toContain("Saltar al contenido");
  expect(html).toContain('href="/ds/privacy"');
  for (const section of privacyPolicyDemoCopy.es.sections) {
    expect(html).toContain(section.heading);
  }
  expect(html).not.toContain("Data we collect");
});

test("the english privacy policy uses the english fixture", () => {
  const html = renderToStaticMarkup(<PrivacyPolicyDemo locale="en" />);
  expectPageComposition(html);
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain("Skip to content");
  expect(html).toContain("Privacy policy");
  expect(html).toContain('href="/ds/privacy/en"');
  expect(html).toContain('href="/ds/contact/en"');
  for (const section of privacyPolicyDemoCopy.en.sections) {
    expect(html).toContain(section.heading);
  }
  expect(html).not.toContain("Saltar al contenido");
  expect(html).not.toContain("Política de privacidad");
});

test("every table of contents anchor resolves to an element id in the page", () => {
  for (const locale of ["es", "en"] as const) {
    const html = renderToStaticMarkup(<PrivacyPolicyDemo locale={locale} />);
    const targets = anchorTargets(html);
    expect(targets.length).toBeGreaterThanOrEqual(6);
    for (const target of targets) {
      expect(html, `${locale} #${target}`).toContain(`id="${target}"`);
    }
    const headings = [...html.matchAll(/<h2 id="([^"]+)"/g)].map(
      (match) => match[1],
    );
    expect(targets).toEqual(headings);
  }
});

test("the table of contents side rail only turns into a row at the large breakpoint", () => {
  const html = renderToStaticMarkup(<PrivacyPolicyDemo />);
  expect(html).toContain("lg:flex-row");
  expect(html).toContain("flex-col");
  expect(html).toContain("lg:w-56");
  expect(html).toContain("mx-auto");
});

test("a shell without sections or date renders no empty nav and no date line", () => {
  const html = renderToStaticMarkup(
    <LegalPageShell title="Aviso legal">
      <p>Texto.</p>
    </LegalPageShell>,
  );
  expect(html).not.toContain('data-slot="legal-page-shell-toc"');
  expect(html).not.toContain("<nav");
  expect(html).not.toContain('data-slot="legal-page-shell-updated"');
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
});

test("the demo source ships no product copy, raw pixel, or raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["copy.ts", "PrivacyPolicyDemo.tsx", "index.ts"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
  }
  const source = readFileSync(
    path.join(directory, "PrivacyPolicyDemo.tsx"),
    "utf8",
  );
  for (const locale of ["es", "en"] as const) {
    const copy = privacyPolicyDemoCopy[locale];
    for (const literal of [
      copy.title,
      copy.updatedLabel,
      copy.tocLabel,
      ...copy.sections.flatMap((section) => [
        section.heading,
        ...section.blocks.flatMap((block) => {
          if (block.kind === "list") {
            return block.items;
          }
          if (block.kind === "link") {
            return [block.text, block.linkLabel, block.closing];
          }
          return [block.text];
        }),
      ]),
    ]) {
      if (literal.length < 4 || !/[a-z]{3}/i.test(literal)) {
        continue;
      }
      expect(source, literal).not.toContain(literal);
    }
  }
});

test("the public entry exports the shell and the demo", async () => {
  const entry = await import("../../../index");
  expect(typeof entry.LegalPageShell).toBe("function");
  expect(typeof entry.PrivacyPolicyDemo).toBe("function");
  expect(entry.privacyPolicyDemoCopy.es.title).toBe("Política de privacidad");
  expect(entry.privacyPolicyDemoCopy.en.title).toBe("Privacy policy");
});
