import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Button } from "../button";
import { DropdownMenu, DropdownMenuTrigger } from "./DropdownMenu";
import {
  dropdownMenuContentVariants,
  dropdownMenuItemVariants,
  dropdownMenuSeparatorVariants,
} from "./types";

function classes(html: string): string[] {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(" ").filter(Boolean);
}

test("a closed trigger is a menu button", () => {
  const html = renderToStaticMarkup(
    <DropdownMenu>
      <DropdownMenuTrigger>Account</DropdownMenuTrigger>
    </DropdownMenu>,
  );
  expect(html.startsWith("<button")).toBe(true);
  expect(html).toContain(">Account<");
  expect(html).toContain('aria-haspopup="menu"');
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain('data-slot="dropdown-menu-trigger"');
  expect(html).not.toContain("style=");
});

test("asChild keeps the button classes and the menu trigger slot", () => {
  const html = renderToStaticMarkup(
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button">Account</Button>
      </DropdownMenuTrigger>
    </DropdownMenu>,
  );
  expect(html.startsWith("<button")).toBe(true);
  expect(html).toContain('type="button"');
  expect(html).toContain('aria-haspopup="menu"');
  expect(html).toContain('data-slot="button"');
  expect(html).toContain("bg-primary");
  expect(classes(html)).toContain("focus-visible:ring-ring");
});

test("the default trigger shows one decorative caret", () => {
  const html = renderToStaticMarkup(
    <DropdownMenu>
      <DropdownMenuTrigger>Account</DropdownMenuTrigger>
    </DropdownMenu>,
  );
  const marks = html.match(/<svg/g) ?? [];
  expect(marks).toHaveLength(1);
  const caret = html.match(/<svg[^>]*>/)?.[0] ?? "";
  expect(caret).toContain('aria-hidden="true"');
  expect(caret).toContain('data-slot="dropdown-menu-caret"');
  expect(html).toContain(">Account");
});

test("the caret adds no text to the trigger label", () => {
  const html = renderToStaticMarkup(
    <DropdownMenu>
      <DropdownMenuTrigger>Account</DropdownMenuTrigger>
    </DropdownMenu>,
  );
  const inner = html.match(/<button[^>]*>(.*)<\/button>/s)?.[1] ?? "";
  expect(inner).toContain("<svg");
  expect(inner.replace(/<[^>]*>/g, "").trim()).toBe("Account");
});

test("asChild keeps the caller element and still shows one caret", () => {
  const html = renderToStaticMarkup(
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button">Account</Button>
      </DropdownMenuTrigger>
    </DropdownMenu>,
  );
  expect(html.startsWith("<button")).toBe(true);
  expect(html).toContain('data-slot="button"');
  expect(html).toContain(">Account");
  const marks = html.match(/<svg/g) ?? [];
  expect(marks).toHaveLength(1);
  expect(html).toContain('data-slot="dropdown-menu-caret"');
});

test("content and items use the popover and accent tokens", () => {
  const content = dropdownMenuContentVariants({}).split(" ");
  expect(content).toContain("bg-popover");
  expect(content).toContain("text-popover-foreground");
  expect(content).toContain("border-border");
  expect(content).toContain("min-w-32");

  const item = dropdownMenuItemVariants({}).split(" ");
  expect(item).toContain("focus:bg-accent");
  expect(item).toContain("focus:text-accent-foreground");
  expect(item).toContain("focus-visible:ring-ring");
  expect(item).not.toContain("pl-8");

  const inset = dropdownMenuItemVariants({ inset: true }).split(" ");
  expect(inset).toContain("pl-8");

  const separator = dropdownMenuSeparatorVariants({}).split(" ");
  expect(separator).toContain("bg-muted");
  expect(separator).toContain("h-px");
});

test("dropdown menu source does not use a raw length or a primitive color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "DropdownMenu.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
  }
});
