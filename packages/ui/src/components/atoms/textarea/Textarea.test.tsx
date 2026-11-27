import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Textarea } from "./Textarea";
import { textareaVariants } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

const base = [
  "flex",
  "min-h-16",
  "w-full",
  "rounded-md",
  "border",
  "border-input",
  "bg-transparent",
  "px-3",
  "py-2",
  "text-sm",
  "text-foreground",
  "transition-colors",
  "outline-none",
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

test("defaults to a multiline field in the input token", () => {
  expect(textareaVariants({})).toBe(base.join(" "));
  const html = renderToStaticMarkup(
    <Textarea id="note" placeholder="Note" aria-label="Note" />,
  );
  expect(html.startsWith("<textarea")).toBe(true);
  expect(html).toContain('id="note"');
  expect(html).toContain('placeholder="Note"');
  expect(html).toContain('aria-label="Note"');
  expect(html).toContain('data-slot="textarea"');
  expect(html).not.toContain("style=");
  expect(classes(html)).toEqual(base);
});

test("forwards rows, disabled, and invalid", () => {
  const rows = renderToStaticMarkup(<Textarea rows={4} />);
  expect(rows).toContain('rows="4"');
  expect(classes(rows)).toContain("border-input");
  expect(classes(rows)).toContain("min-h-16");

  const disabled = renderToStaticMarkup(<Textarea disabled />);
  expect(disabled).toContain("disabled");
  expect(classes(disabled)).toContain("disabled:opacity-50");

  const invalid = renderToStaticMarkup(<Textarea aria-invalid />);
  expect(invalid).toContain('aria-invalid="true"');
  expect(classes(invalid)).toContain("aria-invalid:border-destructive");
});

test("forwards a class name", () => {
  const html = renderToStaticMarkup(<Textarea className="max-w-sm" />);
  expect(classes(html)).toContain("max-w-sm");
  expect(classes(html)).toContain("border-input");
});

test("textarea source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Textarea.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
