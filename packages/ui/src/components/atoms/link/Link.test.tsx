import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Link } from "./Link";
import { linkVariants } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return match?.[1]?.split(" ") ?? [];
}

const base = [
  "inline",
  "rounded-sm",
  "underline-offset-4",
  "transition-colors",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
];

test("defaults to an underlined primary link", () => {
  expect(linkVariants({})).toBe(
    [...base, "text-primary", "underline"].join(" "),
  );
  const html = renderToStaticMarkup(
    <Link id="catalog" href="/ds">
      Catalog
    </Link>,
  );
  expect(html.startsWith("<a")).toBe(true);
  expect(html).toContain('id="catalog"');
  expect(html).toContain('href="/ds"');
  expect(html).toContain('data-slot="link"');
  expect(html).toContain(">Catalog<");
  expect(html).not.toContain("style=");
  expect(html).not.toContain("<button");
  expect(classes(html)).toEqual([...base, "text-primary", "underline"]);
});

test("variants stay on semantic text colors", () => {
  expect(linkVariants({ variant: "muted" }).split(" ")).toContain(
    "text-muted-foreground",
  );
  expect(linkVariants({ variant: "muted" }).split(" ")).toContain("underline");
  expect(linkVariants({ variant: "muted" }).split(" ")).not.toContain(
    "text-primary",
  );
  expect(linkVariants({ variant: "foreground" }).split(" ")).toContain(
    "text-foreground",
  );
  expect(linkVariants({ variant: "foreground" }).split(" ")).toContain(
    "underline",
  );
  expect(linkVariants({ variant: "foreground" }).split(" ")).not.toContain(
    "text-primary",
  );
});

test("forwards href and appends a class name", () => {
  const html = renderToStaticMarkup(
    <Link href="/events" className="font-medium">
      Events
    </Link>,
  );
  expect(html).toContain('href="/events"');
  expect(classes(html)).toContain("font-medium");
  expect(classes(html)).toContain("underline");
});

test("adds a safe rel when the link opens a new tab", () => {
  const blank = renderToStaticMarkup(
    <Link href="https://www.isc2.org" target="_blank">
      ISC2
    </Link>,
  );
  expect(blank).toContain('target="_blank"');
  expect(blank).toContain('rel="noopener noreferrer"');

  const custom = renderToStaticMarkup(
    <Link href="https://www.isc2.org" target="_blank" rel="external">
      ISC2
    </Link>,
  );
  expect(custom).toContain('rel="external"');
  expect(custom).not.toContain("noopener");

  const sameTab = renderToStaticMarkup(<Link href="/ds">Catalog</Link>);
  expect(sameTab).not.toContain("rel=");
});

test("asChild renders the child element", () => {
  const html = renderToStaticMarkup(
    <Link asChild>
      <a href="/ds">Catalog</a>
    </Link>,
  );
  expect(html.startsWith("<a")).toBe(true);
  expect(html).toContain('href="/ds"');
  expect(html).toContain('data-slot="link"');
  expect(html).toContain("text-primary");
  expect(html).not.toContain("<button");
});

test("rejects a variant outside the set", () => {
  expect(() => linkVariants({ variant: "success" as "default" })).toThrow(
    /variant/,
  );
});

test("link source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Link.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
