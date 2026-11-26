import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Skeleton } from "./Skeleton";
import { skeletonClassName, skeletonSizes } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return match?.[1]?.split(" ") ?? [];
}

test("defaults to a muted text placeholder that is hidden from assistive tech", () => {
  expect(skeletonClassName({})).toEqual([
    "block",
    "shrink-0",
    "animate-pulse",
    "bg-muted",
    "h-4",
    "w-24",
    "rounded-md",
  ]);
  const html = renderToStaticMarkup(<Skeleton id="loading" />);
  expect(html.startsWith("<div")).toBe(true);
  expect(html).toContain('id="loading"');
  expect(html).toContain('data-slot="skeleton"');
  expect(html).toContain('aria-hidden="true"');
  expect(html).toContain("background-color:var(--muted)");
  expect(classes(html)).toEqual([
    "block",
    "shrink-0",
    "animate-pulse",
    "bg-muted",
    "h-4",
    "w-24",
    "rounded-md",
  ]);
});

test("sizes stay on the spacing scale", () => {
  const expected: Record<(typeof skeletonSizes)[number], string[]> = {
    text: ["h-4", "w-24"],
    title: ["h-8", "w-24"],
    avatar: ["h-12", "w-12"],
    thumbnail: ["h-24", "w-24"],
    card: ["h-24", "w-full"],
  };
  for (const size of skeletonSizes) {
    const className = skeletonClassName({ size });
    for (const utility of expected[size]) {
      expect(className, size).toContain(utility);
    }
    expect(className.join(" "), size).not.toMatch(/\bh-30\b|\bw-30\b/);
  }
});

test("rounded maps to a radius utility", () => {
  expect(skeletonClassName({ rounded: "none" })).toContain("rounded-none");
  expect(skeletonClassName({ rounded: "sm" })).toContain("rounded-sm");
  expect(skeletonClassName({ rounded: "lg" })).toContain("rounded-lg");
  expect(skeletonClassName({ rounded: "full" })).toContain("rounded-full");
  expect(skeletonClassName({ rounded: "full" })).not.toContain("rounded-md");
});

test("a size or radius outside the set is rejected", () => {
  expect(() => skeletonClassName({ size: "hero" as never })).toThrow(/size/);
  expect(() => skeletonClassName({ rounded: "pill" as never })).toThrow(
    /radius/,
  );
});

test("aria-hidden can be turned off for a parent announcement", () => {
  const html = renderToStaticMarkup(<Skeleton ariaHidden={false} />);
  expect(html).toContain('aria-hidden="false"');
});

test("className is appended after the placeholder classes", () => {
  expect(skeletonClassName({ className: "max-w-full" })).toEqual([
    "block",
    "shrink-0",
    "animate-pulse",
    "bg-muted",
    "h-4",
    "w-24",
    "rounded-md",
    "max-w-full",
  ]);
});

test("the particle source does not contain a raw length or hex", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const name of ["types.ts", "Skeleton.tsx"]) {
    const text = readFileSync(path.join(directory, name), "utf8");
    expect(text, name).not.toMatch(
      /\d+px|#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/,
    );
  }
});
