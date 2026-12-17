import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Prose, type ProseProps, proseVariants } from "../../../index";
import { linkVariants } from "../../atoms/link/types";

const styledElements = [
  "h2",
  "h3",
  "h4",
  "p",
  "ul",
  "ol",
  "li",
  "a",
  "strong",
  "em",
  "blockquote",
  "hr",
  "code",
  "pre",
  "img",
  "figure",
  "figcaption",
  "table",
];

const linkTokens = linkVariants({ variant: "default" }).split(" ");

test("renders the caller markup unchanged and adds no text of its own", () => {
  const body = (
    <>
      <h2>Política de privacidad</h2>
      <p>
        El capítulo trata tus datos con <strong>cuidado</strong>.
      </p>
    </>
  );
  const html = renderToStaticMarkup(<Prose>{body}</Prose>);
  expect(html).toContain('data-slot="prose"');
  expect(html).toMatch(/^<div /);
  expect(html).toContain(
    "<h2>Política de privacidad</h2><p>El capítulo trata tus datos con <strong>cuidado</strong>.</p>",
  );
  expect(html).toMatch(/<div[^>]*><h2>/);
  expect(html).toMatch(/<\/strong>\.<\/p><\/div>$/);
  expect(html.replace(/<[^>]+>/g, "")).toBe(
    "Política de privacidadEl capítulo trata tus datos con cuidado.",
  );
});

test("sets the reading measure without centring and passes id, className and the wrapper tag", () => {
  const html = renderToStaticMarkup(
    <Prose as="article" id="privacy" className="mt-8">
      <p>Texto</p>
    </Prose>,
  );
  expect(html).toMatch(/^<article /);
  expect(html).toContain('id="privacy"');
  expect(html).toContain('data-slot="prose"');
  expect(html).toContain("max-w-prose");
  expect(html).toContain("mt-8");
  expect(html).not.toContain("mx-auto");
  expect(proseVariants()).not.toContain("mx-auto");
});

test("styles every body element through descendant rules", () => {
  const classes = proseVariants().split(" ");
  for (const element of styledElements) {
    expect(
      classes.some((token) => token.startsWith(`[&_${element}]:`)),
      element,
    ).toBe(true);
  }
  for (const token of [
    "[&_h2]:text-2xl",
    "[&_h3]:text-xl",
    "[&_h4]:text-lg",
    "[&_ul]:list-disc",
    "[&_ol]:list-decimal",
    "[&_blockquote]:border-l-4",
    "[&_hr]:border-border",
    "[&_code]:font-mono",
    "[&_pre]:font-mono",
    "[&_img]:max-w-full",
    "[&_figcaption]:text-muted-foreground",
  ]) {
    expect(classes, token).toContain(token);
  }
  expect(proseVariants({ className: "pb-8" })).toBe(`${proseVariants()} pb-8`);
});

test("carries no outer margin or padding on the first and last child", () => {
  const classes = proseVariants().split(" ");
  expect(classes).toContain("[&>*:first-child]:mt-0");
  expect(classes).toContain("[&>*:first-child]:pt-0");
  expect(classes).toContain("[&>*:last-child]:mb-0");
  expect(classes).toContain("[&>*:last-child]:pb-0");
  expect(classes).toContain("[&_p]:my-4");
});

test("wide content scrolls itself instead of widening the page", () => {
  const classes = proseVariants().split(" ");
  expect(classes).toContain("[&_table]:block");
  expect(classes).toContain("[&_table]:overflow-x-auto");
  expect(classes).toContain("[&_pre]:overflow-x-auto");
  expect(classes).toContain("[&_table]:w-full");
});

test("links inside prose carry the house link treatment", () => {
  const classes = proseVariants().split(" ");
  const proseLinkTokens = classes
    .filter((token) => token.startsWith("[&_a]:"))
    .map((token) => token.slice("[&_a]:".length));
  expect([...proseLinkTokens].sort()).toEqual([...linkTokens].sort());
  expect(proseLinkTokens).toContain("text-primary");
  expect(proseLinkTokens).toContain("underline");
  expect(proseLinkTokens).toContain("focus-visible:ring-ring");
});

test("prose source ships no raw pixel, color, token name or copy", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Prose.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(/primary\.\d|neutral\.\d|certification\./);
  }
  const component = readFileSync(path.join(directory, "Prose.tsx"), "utf8");
  const withoutComments = component.replace(/\/\*[\s\S]*?\*\//g, "");
  expect(withoutComments).toContain("{children}");
  expect(withoutComments).not.toMatch(/>[^<>{}]*[A-Za-zÁ-ú]{2}/);
});

test("the public entry exports the molecule and its props", () => {
  const props: ProseProps = { children: <p>Texto</p> };
  expect(typeof Prose).toBe("function");
  expect(props.children).toBeTruthy();
  expect(proseVariants()).toContain("max-w-prose");
});
