import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { visuallyHiddenClassName } from "./types";
import { VisuallyHidden } from "./VisuallyHidden";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return match?.[1]?.split(" ") ?? [];
}

test("renders child text in an sr-only span that assistive tech can read", () => {
  expect(visuallyHiddenClassName({})).toEqual(["sr-only"]);
  const html = renderToStaticMarkup(
    <VisuallyHidden>Save the draft</VisuallyHidden>,
  );
  expect(html.startsWith("<span")).toBe(true);
  expect(html).toContain("Save the draft");
  expect(html).not.toContain("aria-hidden");
  expect(classes(html)).toEqual(["sr-only"]);
});

test("nested content stays in the element", () => {
  const html = renderToStaticMarkup(
    <VisuallyHidden>
      <span>Nested</span>
    </VisuallyHidden>,
  );
  expect(html).toContain("<span>Nested</span>");
  expect(html).not.toContain("aria-hidden");
});

test("an empty helper still exposes the sr-only class", () => {
  const html = renderToStaticMarkup(<VisuallyHidden />);
  expect(classes(html)).toEqual(["sr-only"]);
  expect(html).not.toContain("aria-hidden");
});

test("className is appended after sr-only", () => {
  expect(visuallyHiddenClassName({ className: "font-sans" })).toEqual([
    "sr-only",
    "font-sans",
  ]);
});

test("the particle source does not contain a raw length or hex", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const name of ["types.ts", "VisuallyHidden.tsx"]) {
    const text = readFileSync(path.join(directory, name), "utf8");
    expect(text, name).not.toMatch(
      /\d+px|#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/,
    );
  }
});
