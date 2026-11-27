import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./NavigationMenu";
import {
  navigationMenuTriggerStyle,
  navigationMenuViewportVariants,
} from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

test("a closed trigger sits in a navigation list", () => {
  const html = renderToStaticMarkup(
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Chapter</NavigationMenuTrigger>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>,
  );
  expect(html.startsWith("<nav")).toBe(true);
  expect(html).toContain("<ul");
  expect(html).toContain(">Chapter <svg");
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain('data-slot="navigation-menu"');
  expect(html).toContain('data-slot="navigation-menu-list"');
  expect(html).toContain('data-slot="navigation-menu-trigger"');
  const button = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(button).not.toContain("style=");
  expect(classes(button)).toContain("focus-visible:ring-ring");
});

test("the trigger and the viewport use the background, accent, and popover tokens", () => {
  const trigger = navigationMenuTriggerStyle().split(" ");
  expect(trigger).toContain("bg-background");
  expect(trigger).toContain("hover:bg-accent");
  expect(trigger).toContain("hover:text-accent-foreground");
  expect(trigger).toContain("focus-visible:ring-ring");
  expect(trigger).toContain("h-9");

  const viewport = navigationMenuViewportVariants({}).split(" ");
  expect(viewport).toContain("bg-popover");
  expect(viewport).toContain("text-popover-foreground");
  expect(viewport).toContain("border-border");
});

test("a link keeps the anchor and its href", () => {
  const html = renderToStaticMarkup(
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="/catalog">Catalog</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>,
  );
  expect(html).toContain("<a");
  expect(html).toContain('href="/catalog"');
  expect(html).toContain(">Catalog<");
  expect(html).toContain('data-slot="navigation-menu-link"');
});

test("navigation menu source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "NavigationMenu.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
