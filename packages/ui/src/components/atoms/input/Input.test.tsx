import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Input } from "./Input";
import { inputVariants } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

const base = [
  "flex",
  "h-9",
  "w-full",
  "min-w-0",
  "rounded-md",
  "border",
  "border-input",
  "bg-transparent",
  "px-3",
  "py-1",
  "text-sm",
  "text-foreground",
  "transition-colors",
  "outline-none",
  "file:inline-flex",
  "file:h-7",
  "file:border-0",
  "file:bg-transparent",
  "file:text-sm",
  "file:font-medium",
  "file:text-foreground",
  "placeholder:text-muted-foreground",
  "selection:bg-primary",
  "selection:text-primary-foreground",
  "focus-visible:border-ring",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "disabled:pointer-events-none",
  "disabled:cursor-not-allowed",
  "disabled:opacity-50",
  "aria-invalid:border-destructive",
  "aria-invalid:ring-destructive",
];

test("defaults to a text field in the input token", () => {
  expect(inputVariants({})).toBe(base.join(" "));
  const html = renderToStaticMarkup(
    <Input id="email" placeholder="Email" aria-label="Email" />,
  );
  expect(html.startsWith("<input")).toBe(true);
  expect(html).toContain('id="email"');
  expect(html).toContain('placeholder="Email"');
  expect(html).toContain('aria-label="Email"');
  expect(html).toContain('data-slot="input"');
  expect(html).not.toContain("type=");
  expect(html).not.toContain("style=");
  expect(classes(html)).toEqual(base);
});

test("forwards type, disabled, and invalid", () => {
  const email = renderToStaticMarkup(<Input type="email" />);
  expect(email).toContain('type="email"');
  expect(classes(email)).toContain("border-input");

  const file = renderToStaticMarkup(<Input type="file" />);
  expect(file).toContain('type="file"');
  expect(classes(file)).toContain("file:text-foreground");

  const disabled = renderToStaticMarkup(<Input disabled />);
  expect(disabled).toContain("disabled");
  expect(classes(disabled)).toContain("disabled:opacity-50");

  const invalid = renderToStaticMarkup(<Input aria-invalid />);
  expect(invalid).toContain('aria-invalid="true"');
  expect(classes(invalid)).toContain("aria-invalid:border-destructive");
});

test("forwards a class name", () => {
  const html = renderToStaticMarkup(<Input className="max-w-sm" />);
  expect(classes(html)).toContain("max-w-sm");
  expect(classes(html)).toContain("border-input");
});

test("keeps the caller's data-slot when the caller supplies one", () => {
  const html = renderToStaticMarkup(
    <Input data-slot="site-header-search-input" aria-label="Buscar" />,
  );
  expect(html).toContain('data-slot="site-header-search-input"');
  expect(html).not.toContain('data-slot="input"');
});

test("input source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Input.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
