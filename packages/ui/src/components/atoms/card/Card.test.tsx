import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Button } from "../button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./Card";
import {
  cardContentVariants,
  cardDescriptionVariants,
  cardFooterVariants,
  cardHeaderVariants,
  cardTitleVariants,
  cardVariants,
} from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

const cardBase = [
  "rounded-xl",
  "border",
  "border-border",
  "bg-card",
  "text-card-foreground",
  "shadow",
];

test("defaults to a card surface in the card token", () => {
  expect(cardVariants({})).toBe(cardBase.join(" "));
  const html = renderToStaticMarkup(<Card id="session">Meeting</Card>);
  expect(html.startsWith("<div")).toBe(true);
  expect(html).toContain('id="session"');
  expect(html).toContain('data-slot="card"');
  expect(html).toContain(">Meeting<");
  expect(html).not.toContain("style=");
  expect(classes(html)).toEqual(cardBase);
});

test("parts keep the shadcn slots and padding", () => {
  expect(cardHeaderVariants({}).split(" ")).toEqual([
    "flex",
    "flex-col",
    "space-y-1.5",
    "p-6",
  ]);
  expect(cardTitleVariants({}).split(" ")).toEqual([
    "font-semibold",
    "leading-none",
    "tracking-tight",
  ]);
  expect(cardDescriptionVariants({}).split(" ")).toEqual([
    "text-sm",
    "text-muted-foreground",
  ]);
  expect(cardContentVariants({}).split(" ")).toEqual(["p-6", "pt-0"]);
  expect(cardFooterVariants({}).split(" ")).toEqual([
    "flex",
    "items-center",
    "p-6",
    "pt-0",
  ]);

  const html = renderToStaticMarkup(
    <Card>
      <CardHeader>
        <CardTitle>Chapter meeting</CardTitle>
        <CardDescription>Madrid</CardDescription>
      </CardHeader>
      <CardContent>Next session is open to members.</CardContent>
      <CardFooter>
        <Button type="button">Details</Button>
      </CardFooter>
    </Card>,
  );
  expect(html).toContain('data-slot="card"');
  expect(html).toContain('data-slot="card-header"');
  expect(html).toContain('data-slot="card-title"');
  expect(html).toContain('data-slot="card-description"');
  expect(html).toContain('data-slot="card-content"');
  expect(html).toContain('data-slot="card-footer"');
  expect(html).toContain(">Chapter meeting<");
  expect(html).toContain(">Madrid<");
  expect(html).toContain(">Details<");
  expect(html).not.toContain("<h1");
  expect(html).not.toContain("<h2");
  expect(html).not.toContain("<h3");
});

test("forwards a class name on the surface", () => {
  const html = renderToStaticMarkup(<Card className="max-w-sm">Meeting</Card>);
  expect(classes(html)).toContain("max-w-sm");
  expect(classes(html)).toContain("bg-card");
});

test("card source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Card.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
