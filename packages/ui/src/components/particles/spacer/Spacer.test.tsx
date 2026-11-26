import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Spacer } from "./Spacer";
import { spacerClassName, spacerSizes } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return match?.[1]?.split(" ") ?? [];
}

test("defaults to a vertical decorative spacer of size 4", () => {
  expect(spacerClassName({})).toEqual(["shrink-0", "grow-0", "w-0", "h-4"]);
  const html = renderToStaticMarkup(<Spacer />);
  expect(html.startsWith("<div")).toBe(true);
  expect(html).toContain('aria-hidden="true"');
  expect(classes(html)).toEqual(["shrink-0", "grow-0", "w-0", "h-4"]);
});

test("horizontal axis takes its width from the spacing scale", () => {
  expect(spacerClassName({ axis: "horizontal", size: 8 })).toEqual([
    "shrink-0",
    "grow-0",
    "w-8",
    "h-0",
  ]);
  const html = renderToStaticMarkup(<Spacer axis="horizontal" size={8} />);
  expect(classes(html)).toContain("w-8");
  expect(classes(html)).toContain("h-0");
  expect(classes(html)).not.toContain("h-8");
});

test("both axes reserve width and height", () => {
  const className = spacerClassName({ axis: "both", size: 6 });
  expect(className).toContain("w-6");
  expect(className).toContain("h-6");
  expect(className).not.toContain("w-0");
  expect(className).not.toContain("h-0");
});

test("size is a spacing-scale utility", () => {
  for (const size of spacerSizes) {
    const className = spacerClassName({ axis: "both", size });
    expect(className).toContain(`w-${size}`);
    expect(className).toContain(`h-${size}`);
    expect(className.join(" ")).not.toMatch(
      /\d+px|#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/,
    );
  }
});

test("a size or axis outside the scale is rejected", () => {
  expect(() => spacerClassName({ size: 7 as never })).toThrow(/spacing-scale/);
  expect(() => spacerClassName({ axis: "diagonal" as never })).toThrow(/axis/);
});

test("aria-hidden can be turned off", () => {
  const html = renderToStaticMarkup(<Spacer ariaHidden={false} />);
  expect(html).toContain('aria-hidden="false"');
});

test("className is appended after the layout classes", () => {
  expect(spacerClassName({ className: "min-w-0" })).toEqual([
    "shrink-0",
    "grow-0",
    "w-0",
    "h-4",
    "min-w-0",
  ]);
});
