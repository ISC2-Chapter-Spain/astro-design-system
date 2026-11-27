import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Checkbox } from "./Checkbox";
import { checkboxVariants } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

const base = [
  "peer",
  "size-4",
  "shrink-0",
  "rounded-sm",
  "border",
  "border-input",
  "shadow",
  "outline-none",
  "transition-shadow",
  "focus-visible:border-ring",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
  "disabled:cursor-not-allowed",
  "disabled:opacity-50",
  "aria-invalid:border-destructive",
  "aria-invalid:ring-destructive",
  "data-[state=checked]:border-primary",
  "data-[state=checked]:bg-primary",
  "data-[state=checked]:text-primary-foreground",
];

test("defaults to an unchecked box in the input token", () => {
  expect(checkboxVariants({})).toBe(base.join(" "));
  const html = renderToStaticMarkup(
    <Checkbox id="member" aria-label="Member" />,
  );
  expect(html.startsWith("<button")).toBe(true);
  expect(html).toContain('role="checkbox"');
  expect(html).toContain('aria-checked="false"');
  expect(html).toContain('id="member"');
  expect(html).toContain('aria-label="Member"');
  expect(html).toContain('data-slot="checkbox"');
  expect(html).toContain('data-state="unchecked"');
  expect(html).not.toContain("<svg");
  const button = html.match(/^<button[^>]*>/)?.[0] ?? "";
  expect(button).not.toContain("style=");
  expect(classes(html)).toEqual(base);
});

test("a checked box shows the mark and the primary fill", () => {
  const html = renderToStaticMarkup(<Checkbox checked aria-label="Member" />);
  expect(html).toContain('aria-checked="true"');
  expect(html).toContain('data-state="checked"');
  expect(html).toContain('data-slot="checkbox-indicator"');
  expect(html).toContain("<svg");
  expect(classes(html)).toContain("data-[state=checked]:bg-primary");
});

test("forwards disabled, invalid, indeterminate, and a class name", () => {
  const disabled = renderToStaticMarkup(
    <Checkbox disabled aria-label="Member" />,
  );
  expect(disabled).toContain("disabled");
  expect(classes(disabled)).toContain("disabled:opacity-50");

  const invalid = renderToStaticMarkup(
    <Checkbox aria-invalid aria-label="Member" />,
  );
  expect(invalid).toContain('aria-invalid="true"');
  expect(classes(invalid)).toContain("aria-invalid:border-destructive");

  const mixed = renderToStaticMarkup(
    <Checkbox checked="indeterminate" aria-label="Member" />,
  );
  expect(mixed).toContain('aria-checked="mixed"');
  expect(mixed).toContain('data-state="indeterminate"');
  expect(mixed).toContain("<svg");

  const named = renderToStaticMarkup(
    <Checkbox className="mt-1" aria-label="Member" />,
  );
  expect(classes(named)).toContain("mt-1");
  expect(classes(named)).toContain("border-input");
});

test("checkbox source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Checkbox.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
