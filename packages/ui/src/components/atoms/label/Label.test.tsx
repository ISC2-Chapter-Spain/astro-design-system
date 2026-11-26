import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Input } from "../input";
import { Label } from "./Label";
import { labelVariants } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

const base = [
  "flex",
  "items-center",
  "gap-2",
  "text-sm",
  "leading-none",
  "font-medium",
  "text-foreground",
  "select-none",
  "group-data-[disabled=true]:pointer-events-none",
  "group-data-[disabled=true]:opacity-50",
  "peer-disabled:cursor-not-allowed",
  "peer-disabled:opacity-50",
];

test("defaults to foreground label text", () => {
  expect(labelVariants({})).toBe(base.join(" "));
  const html = renderToStaticMarkup(<Label htmlFor="email">Email</Label>);
  expect(html.startsWith("<label")).toBe(true);
  expect(html).toContain('for="email"');
  expect(html).toContain(">Email<");
  expect(html).toContain('data-slot="label"');
  expect(html).not.toContain("style=");
  expect(classes(html)).toEqual(base);
});

test("names a field through htmlFor", () => {
  const html = renderToStaticMarkup(
    <div>
      <Label htmlFor="email">Email</Label>
      <Input id="email" />
    </div>,
  );
  expect(html).toContain("<label");
  expect(html).toContain('for="email"');
  expect(html).toContain('id="email"');
  expect(html).toContain(">Email<");
  expect(classes(html)).toContain("peer-disabled:opacity-50");
  expect(classes(html)).toContain("text-foreground");
});

test("forwards a class name", () => {
  const html = renderToStaticMarkup(
    <Label htmlFor="email" className="uppercase">
      Email
    </Label>,
  );
  expect(classes(html)).toContain("uppercase");
  expect(classes(html)).toContain("text-foreground");
});

test("label source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Label.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
