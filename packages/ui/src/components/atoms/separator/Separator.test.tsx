import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Separator } from "./Separator";
import { separatorVariants } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

const base = [
  "shrink-0",
  "bg-border",
  "data-[orientation=horizontal]:h-px",
  "data-[orientation=horizontal]:w-full",
  "data-[orientation=vertical]:h-full",
  "data-[orientation=vertical]:w-px",
];

test("defaults to a decorative horizontal rule in the border token", () => {
  expect(separatorVariants({})).toBe(base.join(" "));
  const html = renderToStaticMarkup(<Separator id="break" />);
  expect(html.startsWith("<div")).toBe(true);
  expect(html).toContain('id="break"');
  expect(html).toContain('data-slot="separator"');
  expect(html).toContain('data-orientation="horizontal"');
  expect(html).toContain('role="none"');
  expect(html).not.toContain("aria-orientation");
  expect(html).not.toContain("decorative");
  expect(html).not.toContain("style=");
  expect(classes(html)).toEqual(base);
});

test("vertical orientation keeps the border token and records the axis", () => {
  expect(separatorVariants({ orientation: "vertical" }).split(" ")).toEqual(
    base,
  );
  const html = renderToStaticMarkup(<Separator orientation="vertical" />);
  expect(html).toContain('data-orientation="vertical"');
  expect(html).toContain('role="none"');
  expect(html).toContain("bg-border");
  expect(classes(html)).toEqual(base);
});

test("a non-decorative separator exposes the separator role", () => {
  const horizontal = renderToStaticMarkup(<Separator decorative={false} />);
  expect(horizontal).toContain('role="separator"');
  expect(horizontal).toContain('data-orientation="horizontal"');
  expect(horizontal).not.toContain("aria-orientation");

  const vertical = renderToStaticMarkup(
    <Separator decorative={false} orientation="vertical" />,
  );
  expect(vertical).toContain('role="separator"');
  expect(vertical).toContain('aria-orientation="vertical"');
});

test("forwards a class name", () => {
  const html = renderToStaticMarkup(<Separator className="my-4" />);
  expect(classes(html)).toContain("my-4");
  expect(classes(html)).toContain("bg-border");
});

test("rejects an orientation outside the shadcn set", () => {
  expect(() =>
    separatorVariants({ orientation: "diagonal" as "horizontal" }),
  ).toThrow(/orientation/);
});

test("separator source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Separator.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
