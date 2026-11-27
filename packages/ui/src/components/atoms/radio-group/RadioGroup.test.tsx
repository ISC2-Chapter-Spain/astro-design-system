import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";
import { radioGroupItemVariants, radioGroupVariants } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

test("the checked item is named and the other item is not", () => {
  const html = renderToStaticMarkup(
    <RadioGroup defaultValue="events" aria-label="Chapter">
      <RadioGroupItem value="events" aria-label="Events" />
      <RadioGroupItem value="about" aria-label="About" />
    </RadioGroup>,
  );
  expect(html).toContain('role="radiogroup"');
  expect(html).toContain('role="radio"');
  expect(html).toContain('aria-checked="true"');
  expect(html).toContain('aria-checked="false"');
  expect(html).toContain('aria-label="Events"');
  expect(html).toContain('aria-label="About"');
  expect(html).toContain('data-slot="radio-group"');
  expect(html).toContain('data-slot="radio-group-item"');
  const item = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(item).not.toContain("style=");
  expect(classes(html)).toContain("gap-2");
  expect(item).toContain("border-primary");
  expect(item).toContain("focus-visible:ring-ring");
  expect(html).toContain("<svg");
});

test("the group and the item use the primary and ring tokens", () => {
  const group = radioGroupVariants({}).split(" ");
  expect(group).toContain("grid");
  expect(group).toContain("gap-2");

  const item = radioGroupItemVariants({}).split(" ");
  expect(item).toContain("border-primary");
  expect(item).toContain("text-primary");
  expect(item).toContain("rounded-full");
  expect(item).toContain("h-4");
  expect(item).toContain("focus-visible:ring-ring");
  expect(item).toContain("disabled:opacity-50");
});

test("a disabled item stays disabled", () => {
  const html = renderToStaticMarkup(
    <RadioGroup defaultValue="events" aria-label="Chapter">
      <RadioGroupItem value="events" aria-label="Events" />
      <RadioGroupItem value="archive" aria-label="Archive" disabled />
    </RadioGroup>,
  );
  expect(html).toContain("disabled");
  expect(html).toContain('aria-label="Archive"');
});

test("radio group source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "RadioGroup.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
