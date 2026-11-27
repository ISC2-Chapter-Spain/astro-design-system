import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Select, SelectTrigger, SelectValue } from "./Select";
import {
  selectContentVariants,
  selectItemVariants,
  selectSeparatorVariants,
  selectTriggerVariants,
} from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

test("a closed trigger is a combobox in the input token", () => {
  const html = renderToStaticMarkup(
    <Select>
      <SelectTrigger aria-label="Chapter">
        <SelectValue placeholder="Chapter" />
      </SelectTrigger>
    </Select>,
  );
  expect(html.startsWith("<button")).toBe(true);
  expect(html).toContain('role="combobox"');
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain('aria-label="Chapter"');
  expect(html).toContain(">Chapter<");
  expect(html).toContain('data-slot="select-trigger"');
  expect(html).toContain('data-size="default"');
  expect(html).toContain("<svg");
  const button = html.match(/^<button[^>]*>/)?.[0] ?? "";
  expect(button).not.toContain("style=");
  expect(classes(html)).toContain("border-input");
  expect(classes(html)).toContain("focus-visible:ring-ring");
  expect(classes(html)).toContain("data-[size=default]:h-9");
});

test("forwards size, disabled, invalid, and a class name", () => {
  const small = renderToStaticMarkup(
    <Select>
      <SelectTrigger aria-label="Chapter" size="sm" className="w-48" disabled />
    </Select>,
  );
  expect(small).toContain('data-size="sm"');
  expect(small).toContain("disabled");
  expect(classes(small)).toContain("w-48");
  expect(classes(small)).toContain("data-[size=sm]:h-8");
  expect(classes(small)).toContain("disabled:opacity-50");

  const invalid = renderToStaticMarkup(
    <Select>
      <SelectTrigger aria-label="Chapter" aria-invalid />
    </Select>,
  );
  expect(invalid).toContain('aria-invalid="true"');
  expect(classes(invalid)).toContain("aria-invalid:border-destructive");
});

test("rejects an unknown size", () => {
  expect(() => selectTriggerVariants({ size: "wide" as "default" })).toThrow(
    "Invalid select size: wide",
  );
});

test("content and items use the popover and accent tokens", () => {
  const content = selectContentVariants({}).split(" ");
  expect(content).toContain("bg-popover");
  expect(content).toContain("text-popover-foreground");
  expect(content).toContain("border-border");
  expect(content).toContain("min-w-32");
  expect(content).not.toContain("data-[side=bottom]:translate-y-1");

  const popper = selectContentVariants({ position: "popper" }).split(" ");
  expect(popper).toContain("data-[side=bottom]:translate-y-1");

  const item = selectItemVariants({}).split(" ");
  expect(item).toContain("focus:bg-accent");
  expect(item).toContain("focus:text-accent-foreground");
  expect(item).toContain("pr-8");

  const separator = selectSeparatorVariants({}).split(" ");
  expect(separator).toContain("bg-border");
  expect(separator).toContain("h-px");
});

test("select source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Select.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
