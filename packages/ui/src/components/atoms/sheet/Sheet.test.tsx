import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Button } from "../button";
import { Sheet, SheetTrigger } from "./Sheet";
import {
  sheetContentVariants,
  sheetDescriptionVariants,
  sheetOverlayVariants,
  sheetTitleVariants,
} from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

test("a closed trigger is a dialog button", () => {
  const html = renderToStaticMarkup(
    <Sheet>
      <SheetTrigger>Menu</SheetTrigger>
    </Sheet>,
  );
  expect(html.startsWith("<button")).toBe(true);
  expect(html).toContain(">Menu<");
  expect(html).toContain('aria-haspopup="dialog"');
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain('data-slot="sheet-trigger"');
  expect(html).not.toContain("style=");
  expect(classes(html)).toContain("focus-visible:ring-ring");
});

test("asChild keeps the button classes and the dialog trigger role", () => {
  const html = renderToStaticMarkup(
    <Sheet>
      <SheetTrigger asChild>
        <Button type="button">Menu</Button>
      </SheetTrigger>
    </Sheet>,
  );
  expect(html.startsWith("<button")).toBe(true);
  expect(html).toContain('type="button"');
  expect(html).toContain('aria-haspopup="dialog"');
  expect(html).toContain('data-slot="button"');
  expect(html).toContain("bg-primary");
  expect(classes(html)).toContain("focus-visible:ring-ring");
});

test("the panel and the overlay use the background and foreground tokens", () => {
  const right = sheetContentVariants({}).split(" ");
  expect(right).toContain("bg-background");
  expect(right).toContain("text-foreground");
  expect(right).toContain("border-border");
  expect(right).toContain("right-0");
  expect(right).toContain("border-l");

  const left = sheetContentVariants({ side: "left" }).split(" ");
  expect(left).toContain("left-0");
  expect(left).toContain("border-r");
  expect(left).not.toContain("right-0");

  expect(() => sheetContentVariants({ side: "center" as "right" })).toThrow(
    /side/,
  );

  const overlay = sheetOverlayVariants({}).split(" ");
  expect(overlay).toContain("bg-foreground/80");

  expect(sheetTitleVariants({}).split(" ")).toContain("text-foreground");
  expect(sheetDescriptionVariants({}).split(" ")).toContain(
    "text-muted-foreground",
  );
});

test("the wide panel leaves a narrow gutter below sm and the default keeps the narrow width", () => {
  const wide = sheetContentVariants({ side: "right", size: "wide" }).split(" ");
  expect(wide).toContain("right-0");
  expect(wide).toContain("w-[calc(100dvw-2.5rem)]");
  expect(wide).toContain("sm:max-w-[34rem]");
  expect(wide).toContain("border-l");
  expect(wide).not.toContain("w-3/4");
  expect(wide).not.toContain("sm:max-w-sm");

  const narrow = sheetContentVariants({ side: "right" }).split(" ");
  expect(narrow).toContain("w-3/4");
  expect(narrow).toContain("sm:max-w-sm");
  expect(narrow.join(" ")).toBe(
    sheetContentVariants({ side: "right", size: "default" }),
  );

  expect(() =>
    sheetContentVariants({ side: "right", size: "huge" as "wide" }),
  ).toThrow(/size/);
});

test("sheet source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "Sheet.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
