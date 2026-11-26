import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Divider } from "./Divider";
import { dividerClassName } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return match?.[1]?.split(" ") ?? [];
}

test("defaults to a full-width decorative rule in the border token", () => {
  expect(dividerClassName({})).toEqual([
    "shrink-0",
    "w-full",
    "border-t",
    "border-border",
  ]);
  const html = renderToStaticMarkup(<Divider id="rule" />);
  expect(html.startsWith("<div")).toBe(true);
  expect(html).toContain('id="rule"');
  expect(html).toContain('aria-hidden="true"');
  expect(html).toContain("border-color:var(--border)");
  expect(html).not.toContain("role=");
  expect(classes(html)).toEqual([
    "shrink-0",
    "w-full",
    "border-t",
    "border-border",
  ]);
  expect(classes(html).join(" ")).not.toMatch(
    /\d+px|#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/,
  );
});

test("vertical orientation uses a full-height side border", () => {
  expect(dividerClassName({ orientation: "vertical" })).toEqual([
    "shrink-0",
    "h-full",
    "border-s",
    "border-border",
  ]);
  const html = renderToStaticMarkup(<Divider orientation="vertical" />);
  expect(classes(html)).toContain("border-s");
  expect(classes(html)).toContain("h-full");
  expect(classes(html)).not.toContain("border-t");
  expect(classes(html)).not.toContain("w-full");
});

test("an orientation outside the pair is rejected", () => {
  expect(() => dividerClassName({ orientation: "diagonal" as never })).toThrow(
    /orientation/,
  );
});

test("className is appended after the rule classes", () => {
  expect(dividerClassName({ className: "my-4" })).toEqual([
    "shrink-0",
    "w-full",
    "border-t",
    "border-border",
    "my-4",
  ]);
});
