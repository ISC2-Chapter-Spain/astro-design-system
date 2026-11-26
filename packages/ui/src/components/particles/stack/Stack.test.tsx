import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Stack } from "./Stack";
import { stackClassName, stackGaps } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return match?.[1]?.split(" ") ?? [];
}

test("defaults to a column with gap 4", () => {
  expect(stackClassName({})).toEqual(["flex", "flex-col", "gap-4"]);
  const html = renderToStaticMarkup(
    <Stack>
      <span>One</span>
      <span>Two</span>
    </Stack>,
  );
  expect(html.startsWith("<div")).toBe(true);
  expect(classes(html)).toEqual(["flex", "flex-col", "gap-4"]);
  expect(html).toContain("One");
  expect(html).toContain("Two");
});

test("direction row lays children on the horizontal axis", () => {
  expect(stackClassName({ direction: "row" })).toContain("flex-row");
  expect(stackClassName({ direction: "row" })).not.toContain("flex-col");
  const html = renderToStaticMarkup(
    <Stack direction="row">
      <span>One</span>
      <span>Two</span>
    </Stack>,
  );
  expect(classes(html)).toContain("flex-row");
  expect(classes(html)).not.toContain("flex-col");
});

test("gap is a spacing-scale utility", () => {
  for (const gap of stackGaps) {
    const className = stackClassName({ gap });
    expect(className).toContain(`gap-${gap}`);
    expect(className.join(" ")).not.toMatch(
      /\d+px|#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/,
    );
  }
});

test("a gap or direction outside the scale is rejected", () => {
  expect(() => stackClassName({ gap: 7 as never })).toThrow(/spacing-scale/);
  expect(() => stackClassName({ direction: "reverse" as never })).toThrow(
    /direction/,
  );
});

test("nested stacks keep their own gap", () => {
  const html = renderToStaticMarkup(
    <Stack gap={8}>
      <span>Outer</span>
      <Stack direction="row" gap={2}>
        <span>Inner</span>
      </Stack>
    </Stack>,
  );
  expect(html).toContain("gap-8");
  expect(html).toContain("gap-2");
  expect(html).toContain("flex-row");
  expect(html).not.toMatch(/\bm[trblxy]?-\d/);
  const outer = classes(html);
  expect(outer).toContain("gap-8");
  expect(outer).not.toContain("gap-2");
});

test("one child and no children still expose the stack classes", () => {
  expect(classes(renderToStaticMarkup(<Stack>Only</Stack>))).toContain("gap-4");
  expect(classes(renderToStaticMarkup(<Stack />))).toEqual([
    "flex",
    "flex-col",
    "gap-4",
  ]);
});

test("className is appended after the layout classes", () => {
  expect(stackClassName({ className: "min-w-0" })).toEqual([
    "flex",
    "flex-col",
    "gap-4",
    "min-w-0",
  ]);
});
