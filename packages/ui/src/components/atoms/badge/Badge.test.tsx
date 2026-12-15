import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Badge } from "./Badge";
import { badgeVariants } from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").replaceAll("&amp;", "&").split(" ").filter(Boolean);
}

const base = [
  "inline-flex",
  "w-fit",
  "shrink-0",
  "items-center",
  "justify-center",
  "gap-1",
  "overflow-hidden",
  "rounded-full",
  "border",
  "px-2",
  "py-0.5",
  "text-xs",
  "font-medium",
  "whitespace-nowrap",
  "transition-colors",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-ring",
];

test("defaults to a primary badge", () => {
  expect(badgeVariants({})).toBe(
    [
      ...base,
      "border-transparent",
      "bg-primary",
      "text-primary-foreground",
      "[a&]:hover:bg-primary/90",
    ].join(" "),
  );
  const html = renderToStaticMarkup(<Badge id="status">New</Badge>);
  expect(html.startsWith("<span")).toBe(true);
  expect(html).toContain('id="status"');
  expect(html).toContain('data-slot="badge"');
  expect(html).toContain('data-variant="default"');
  expect(html).toContain(">New<");
  expect(html).not.toContain("style=");
  expect(classes(html)).toEqual([
    ...base,
    "border-transparent",
    "bg-primary",
    "text-primary-foreground",
    "[a&]:hover:bg-primary/90",
  ]);
});

test("variants use semantic pairs and the dark brand ramp", () => {
  const secondary = badgeVariants({ variant: "secondary" }).split(" ");
  expect(secondary).toContain("bg-secondary");
  expect(secondary).toContain("text-secondary-foreground");
  expect(secondary).not.toContain("bg-primary");

  const destructive = badgeVariants({ variant: "destructive" }).split(" ");
  expect(destructive).toContain("bg-destructive");
  expect(destructive).toContain("text-white");

  const outline = badgeVariants({ variant: "outline" }).split(" ");
  expect(outline).toContain("border-border");
  expect(outline).toContain("text-foreground");
  expect(outline).not.toContain("border-transparent");

  const ghost = badgeVariants({ variant: "ghost" }).split(" ");
  expect(ghost).toContain("text-foreground");
  expect(ghost).not.toContain("bg-primary");

  const link = badgeVariants({ variant: "link" }).split(" ");
  expect(link).toContain("text-primary");
  expect(link).toContain("underline-offset-4");
  expect(link).not.toContain("bg-primary");

  const brandDark = badgeVariants({ variant: "brand-dark" }).split(" ");
  expect(brandDark).toContain("bg-[color:var(--primitive-color-brand-700)]");
  expect(brandDark).toContain("text-white");
  expect(brandDark).not.toContain("bg-primary");
});

test("forwards a class name", () => {
  const html = renderToStaticMarkup(<Badge className="uppercase">Draft</Badge>);
  expect(classes(html)).toContain("uppercase");
  expect(classes(html)).toContain("bg-primary");
});

test("asChild renders the child element", () => {
  const html = renderToStaticMarkup(
    <Badge asChild>
      <a href="/docs">Docs</a>
    </Badge>,
  );
  expect(html.startsWith("<a")).toBe(true);
  expect(html).toContain('href="/docs"');
  expect(html).toContain('data-slot="badge"');
  expect(html).toContain('data-variant="default"');
  expect(html).toContain("bg-primary");
  expect(html).not.toContain("<span");
});

test("rejects a variant outside the shadcn set", () => {
  expect(() => badgeVariants({ variant: "success" as "default" })).toThrow(
    /variant/,
  );
});

test("badge source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Badge.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
